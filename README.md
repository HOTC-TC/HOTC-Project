# Heart of the City Development Center — website draft

# Live site - [Mackmusial](https://mackmusial.github.io/HOTC-Project/)
Plain HTML/CSS/JS. No build step. Open `index.html` in a browser to preview.

## Layout
- `index.html`, `adult-programming.html`, `youth-families.html`, `about.html`, `get-involved.html`, `contact.html`
- `css/styles.css`: all styles. Brand colors are variables at the top. Adult pages turn red through `data-section="adult"` on `<body>`.
- `js/main.js`: the header, footer and newsletter band (edit once, all pages update), the Key Focus tabs, and the forms.
- `assets/logo/`, `assets/img/`: web-sized logo and photos.
- `apps-script/Code.gs`: contact form backend, not deployed yet.
- `404.html`, `robots.txt`, `sitemap.xml`: the "page not found" page and the files search engines read. Add new pages to the sitemap.
- `contact-us.html`, `adultdayprogram.html`, `take-action.html`, `sponsor.html`, `events.html`: forward the old website's addresses to the new pages.
- `assets/img/share-card.jpg`: the preview image shown when a link is shared on Facebook or in a text.

## Publish to GitHub Pages
Push this folder to a GitHub repo, then Settings > Pages > Deploy from branch > `main` / root.

## Finding what's unfinished
- Search for `[PLACEHOLDER` to find content still needed from the client or the old site.
- Wording we wrote for the client to review: Adult Programming service descriptions, the Learn/Grow/Engage/Heal definitions on About, and the Youth service cards that had no client text. (The on-page draft tags were removed at the client's request.)
- Search for `TODO(` to find the form hookup.
