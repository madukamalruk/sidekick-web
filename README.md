<p align="center">
  <img src="src/assets/brand/sidekick-light.svg" alt="Sidekick" width="64" height="64">
</p>

<h1 align="center">Sidekick Web</h1>

<p align="center">
  <strong>Your calm, offline operating system for Sri Lankan campus life.</strong><br>
  Official product showcase &amp; Play Store / App Store legal portal for <strong>Sidekick</strong> (Android <code>.apk</code> · Web PWA · iOS).
</p>

<p align="center">
  <a href="https://github.com/madukamalruk/sidekick-web/actions/workflows/ci.yml"><img src="https://github.com/madukamalruk/sidekick-web/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/Hosting-Rs.%200%20Static-285247" alt="Rs. 0 Static Hosting">
  <img src="https://img.shields.io/badge/Privacy-PDPA%20%26%20Store%20Ready-285247" alt="PDPA & Store Ready">
  <img src="https://img.shields.io/badge/Languages-English%20%7C%20%E0%B7%83%E0%B7%92%E0%B6%82%E0%B7%84%E0%B6%BD-285247" alt="English | Sinhala">
</p>


<p align="center"><strong>Live:</strong> <a href="https://sidekick-web-cdf.pages.dev">sidekick-web-cdf.pages.dev</a> · App source: <a href="https://github.com/madukamalruk/sidekick-app">sidekick-app</a> (private)</p>

---

## Highlights

- **Interactive 6.1" (`390×844`) Phone Showcase:** Live **Budget \| Bills only** mode toggle, **1-tap Public Privacy Blur** (`👁`) masking `Rs.`, Index No., NIC, and Bank Details, `< Month >` switcher, and 5 keyboard-accessible module tabs.
- **Full Sidekick v1.0 + v1.1 Coverage:**
  - **Today & Quick-Copy Cards:** Safe-to-Spend, Exam Hall Pass, Moodle countdown, NIC/Bank/ACA links.
  - **Ledger (`මුදල් & ණය පොත`):** Expense + Income logging, Friends & Projects IOUs, Fixed Bill Due Tracker, Boarding & Weekly Chores, Isolated Club Pools (`Never mixes with your money`), and Shared Google Sheet SHA-256 Audit Ledger.
  - **Studio (`40 Pro Vector Templates`):** Lost & Found Toolkit (`My Gear Vault`, A4 QR stickers, `1:1`/`9:16` & Tear-Off posters), Assignment Cover PDF, Scan-to-PDF (`< 2 MB` LMS + reorder), `< 200 KB` photo resizer, LinkedIn-imported CVs, and Event Captions.
  - **Academics & Desk:** UoM 4.0 GPA/CGPA & Class Predictor, Weekly Timetable + Class Change Cards, 80% Attendance Guard, Photo-to-Timetable (BYOK), and Share-Sheet Module Shelf + Board Snap.
  - **Security & Compliance:** PBKDF2 PIN + Biometrics, Android `FLAG_SECURE`, `.json`/`.csv` backup/restore, `VACUUM` Erase All, and bilingual `English | සිංහල` Guide (`?`).
- **Store-Ready Bilingual Legal Portal:** [Privacy Policy](src/privacy.html) (Sri Lanka PDPA No. 9 of 2022 + Play Data Safety + App Store Privacy), [Terms of Use](src/terms.html), and [Data Deletion & Safety](src/data-deletion.html) rendered with official variable `NotoSansSinhala.woff2`.

## Architecture

```mermaid
flowchart LR
  SRC["src/ (HTML, CSS, JS, Fonts, SVGs)"] -->|"python build.py"| DIST["dist/ (Zero-Bloat Static Bundle)"]
  DIST --> HOST["Cloudflare Pages / GitHub Pages / Vercel (Rs. 0)"]
  APP["Sidekick Mobile & PWA"] -->|"100% Local-First"| LOCAL["SQLite / IndexedDB + Keystore"]
  APP -.->|"Opt-in BYOK"| AI["Gemini / OpenAI / Claude"]
  APP -.->|"Opt-in Group Sync"| GS["Shared Google Sheet + Drive"]
```

## One-Command Local Setup

```bash
python build.py && python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Then open **http://localhost:4173/**. Run verification tests anytime with:

```bash
python tests/verify_site.py && node --check dist/site.js
```

## Configure Release Links & Deploy

1. Edit `src/config.js` with verified HTTPS URLs for `ANDROID_APK_URL`, `WEB_APP_URL`, and `FEEDBACK_FORM_URL`.
2. Build for your target origin:
   ```bash
   SIDEKICK_SITE_URL=https://your-domain.com python build.py
   ```
3. Deploy `dist/` to **Cloudflare Pages**, **GitHub Pages**, or **Vercel**.

## Contributing & Discussions

Questions about Sidekick, Sinhala phrasing, or store compliance? Join **GitHub Discussions** or see [CONTRIBUTING.md](CONTRIBUTING.md) and [ARCHITECTURE.md](ARCHITECTURE.md).
