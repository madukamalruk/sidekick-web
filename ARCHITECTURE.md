# Architecture Overview

`sidekick-web` is a zero-dependency static site generator built on Python's standard library (`build.py`) that assembles `src/` into a deployable `dist/` bundle.

```text
src/
  layout.html          # Shared sticky header, SVG sprite, and footer shell
  index.html           # Hero, 6.1" interactive phone showcase, 5-tab explorer, trust & maker cards
  privacy.html         # Bilingual EN/SI Privacy Policy (PDPA No. 9 of 2022 + Store Data Safety)
  terms.html           # Bilingual EN/SI Terms of Use
  data-deletion.html   # Bilingual EN/SI Erase All & Google disconnect guide
  styles.css           # Forest Ink Light + True-Neutral Dark tokens, Sinhala shaping, motion
  site.js              # Theme, Privacy Blur, dual-mode Today, month switcher, tilt, clipboard, reveals
  config.js            # Public HTTPS links (ANDROID_APK_URL, WEB_APP_URL, FEEDBACK_FORM_URL)
  assets/              # Brand SVGs, Inter.woff, NotoSansSinhala.woff2 (v36), icons, textures
```

## Privacy & Security Boundaries

- **Zero backend / zero tracking:** No analytics, cookies, or user accounts.
- **Synthetic demo data:** All phone figures (`Rs. 601.66`, `240104M`, `200100000000`, `0000 0000 0000`) are illustrative placeholders.
- **Strict URL validation:** `site.js` accepts only `https:` release links and validated Google Form URLs from `config.js`.
