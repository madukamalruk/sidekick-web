"""Verify built static site markup, links, anchors, CSS assets, manifest, and sitemap."""

from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
ROUTES = ("index.html", "privacy.html", "terms.html", "data-deletion.html")


class PageMarkup(HTMLParser):
    def __init__(self, name: str) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.links: list[str] = []
        self.name = name
        self.feed((DIST / name).read_text(encoding="utf-8"))

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        data = dict(attrs)
        if "id" in data and data["id"] is not None:
            assert data["id"] not in self.ids, f"Duplicate id {data['id']} in {self.name}"
            self.ids.add(data["id"])
        for key in ("href", "src"):
            val = data.get(key)
            if val:
                self.links.append(val)


def main() -> None:
    pages = {name: PageMarkup(name) for name in ROUTES}
    for name, page in pages.items():
        raw = (DIST / name).read_text(encoding="utf-8")
        assert "{{" not in raw, f"Unresolved template token in {name}"
        for link in page.links:
            parsed = urlsplit(link)
            if parsed.scheme or parsed.netloc:
                continue
            target = unquote(parsed.path) or name
            assert (DIST / target).is_file(), f"Missing target {target} referenced in {name}"
            if parsed.fragment and target in pages:
                assert parsed.fragment in pages[target].ids, (
                    f"Missing anchor #{parsed.fragment} in {target} (linked from {name})"
                )

    css = (DIST / "styles.css").read_text(encoding="utf-8")
    for asset in re.findall(r"url\(([^)]+)\)", css):
        clean = asset.strip("'\"")
        assert (DIST / clean).is_file(), f"Missing CSS asset {clean}"

    manifest = json.loads((DIST / "manifest.json").read_text(encoding="utf-8"))
    for icon in manifest["icons"]:
        assert (DIST / icon["src"]).is_file(), f"Missing manifest icon {icon['src']}"

    sitemap = ElementTree.parse(DIST / "sitemap.xml").getroot()
    assert len(sitemap) == len(ROUTES), "Unexpected sitemap URL count"
    print("Static verification passed: 4 pages, links, anchors, CSS assets, manifest, and sitemap.")


if __name__ == "__main__":
    main()
