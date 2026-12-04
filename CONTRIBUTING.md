# Contributing to Sidekick Web

Thanks for helping improve **Sidekick Web**!

## Development Workflow

1. Fork or branch off `main` (never commit directly to `main`).
2. Keep the zero-bloat architecture intact: static HTML, CSS, vanilla JS, and Python's standard library (`build.py`).
3. Verify your changes locally before opening a Pull Request:
   ```bash
   python build.py
   python tests/verify_site.py
   node --check dist/site.js
   ```
4. Test both **Light** and **Dark** themes at `390px` (mobile) and `1280px` (desktop), and check English + **සිංහල** legal pages.
5. Never commit secrets, personal credentials, or generated `dist/` output.

## Questions & Ideas

Use **GitHub Discussions** (Q&A) for setup questions, Sinhala phrasing suggestions, or store-compliance feedback.
