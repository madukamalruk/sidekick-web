# Sidekick website

- Read `docs/prd.md` for scope and `docs/plan.md` for verification. Read `docs/decisions.md` when changing hosting, privacy language, or distribution links.
- Work inside this site directory. Read original assets and product behavior from the Sidekick app checkout. Keep app source changes in a separate task.
- Use static HTML, CSS, and vanilla JavaScript. Build with `python build.py`, then serve with `python -m http.server 4173 --bind 127.0.0.1 --directory dist`.
- Retain relative page and asset links for subdirectory hosting. Set `SIDEKICK_SITE_URL` to the deployment base URL when building crawler and social metadata.
- Store only public release URLs in `src/config.js`. Use synthetic phone values. Verify the staged source is free of secrets before committing. Ask before pushing or publishing maker details.
