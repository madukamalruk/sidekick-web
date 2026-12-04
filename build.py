"""Build the portable, static Sidekick website with Python's standard library."""

import html
import os
from pathlib import Path
import shutil
from urllib.parse import urlsplit
from xml.sax.saxutils import escape as xml_escape


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'src'
DIST = ROOT / 'dist'
BASE = os.environ.get('SIDEKICK_SITE_URL', 'http://localhost:4173').rstrip('/')
PAGES = {
    'index': (
        'Sidekick — Your calm, offline companion for Sri Lankan campus life',
        'Local-first Sri Lankan university student OS for Android, Web PWA, and iOS. Safe-to-Spend budgeting, ණය පොත IOUs, 40 Pro Studio printables, UoM GPA/CGPA, and 80% Attendance Guard.',
    ),
    'privacy': (
        'Privacy Policy · Sidekick',
        'Learn what Sidekick stores locally on your device, what optional integrations send, your rights under Sri Lanka PDPA No. 9 of 2022, and store data safety details.',
    ),
    'terms': (
        'Terms of Use · Sidekick',
        'Read Sidekick’s terms for free personal use, local backups, optional BYOK AI services, shared Google Sheets, and academic planning tools.',
    ),
    'data-deletion': (
        'Data Deletion & Safety · Sidekick',
        'Step-by-step guide to erase local Sidekick data, scrub SQLite free pages, remove backups, and disconnect Google Sheets and Drive.',
    ),
}


def read(name: str) -> str:
    return (SOURCE / name).read_text(encoding='utf-8')


def write(name: str, content: str) -> None:
    (DIST / name).write_text(content, encoding='utf-8', newline='\n')


def build() -> None:
    url = urlsplit(BASE)
    if url.scheme not in {'https', 'http'} or not url.hostname or url.query or url.fragment or url.username:
        raise ValueError('Set SIDEKICK_SITE_URL to a site base such as https://example.com/sidekick')

    DIST.mkdir(exist_ok=True)
    assets_src = SOURCE / 'assets'
    assets_dist = DIST / 'assets'
    if assets_src.is_dir():
        shutil.copytree(assets_src, assets_dist, dirs_exist_ok=True)

    for asset in ('styles.css', 'site.js', 'config.js', 'manifest.json'):
        shutil.copyfile(SOURCE / asset, DIST / asset)

    portrait_exists = (assets_src / 'maker-photo.jpg').is_file() or (assets_dist / 'maker-photo.jpg').is_file()
    photo = (
        '<img src="assets/maker-photo.jpg" alt="Geeganage Maduka Malruk" width="160" height="160" loading="lazy">'
        if portrait_exists
        else ''
    )

    template = read('layout.html')
    legal_tools = read('legal-tools.html').strip()
    for page, (title, description) in PAGES.items():
        canonical = f'{BASE}/' if page == 'index' else f'{BASE}/{page}.html'
        content = (
            template.replace('{{TITLE}}', html.escape(title))
            .replace('{{DESCRIPTION}}', html.escape(description))
            .replace('{{URL}}', html.escape(canonical, quote=True))
            .replace('{{BASE}}', html.escape(BASE, quote=True))
            .replace('{{BODY}}', read(f'{page}.html').strip())
            .replace('{{LEGAL_TOOLS}}', legal_tools)
            .replace('{{MAKER_PHOTO}}', photo)
        )
        write(f'{page}.html', content)

    locations = [f'{BASE}/' if page == 'index' else f'{BASE}/{page}.html' for page in PAGES]
    entries = '\n'.join(f'  <url><loc>{xml_escape(location)}</loc></url>' for location in locations)
    write(
        'sitemap.xml',
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f'{entries}\n</urlset>\n',
    )
    write('robots.txt', f'User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n')
    print(f'Built {len(PAGES)} HTML pages and copied assets into {DIST}')


if __name__ == '__main__':
    build()
