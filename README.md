# Jackson W. Ayers — Portfolio (`ayerswj.github.io`)

Zero-build static portfolio hosted on GitHub Pages (`awesome` branch).

## Structure
- `index.html` — Flagship overview, interactive topology canvas, impact metrics, interactive architecture explorer, and quick snapshots
- `experience.html` — Full work experience (Root, USAA, CDK Global, earlier roles) and research/entrepreneurship programs
- `projects.html` — Filterable project showcase (ParetoML, Meeting of Minds, Robinhood List Sync, CS3398 Trivia REST API) and architecture explorer
- `techstack.html` — Filterable & searchable polyglot technology matrix with production context
- `education.html` — Formal education timeline (UT Austin M.S. CS, Texas State B.S. CS, ACC A.S. CS)
- `404.html` — Custom 404 page
- `assets/js/portfolio-data.js` — Single source of truth for all portfolio content
- `assets/css/theme.css` — Dark-first + light-mode responsive design system
- `assets/js/site.js`, `assets/js/home-ui.js`, `assets/js/pages-ui.js` — Shared shell, `⌘K` command palette, spotlight interactions, and page renderers

## Local Preview
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.
