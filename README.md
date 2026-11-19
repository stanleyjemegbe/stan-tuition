# Stan Tuition website

Static website for Stan Tuition, a small-group Maths and English tuition service for ages 6–16. It's deployed to GitHub Pages with GitHub Actions.

**Live site:** https://stanleyjemegbe.github.io/stan-tuition/

## Structure

```
index.html            Home page (all main sections)
privacy.html          Privacy policy template
404.html              Not-found page
css/styles.css        Styles
js/main.js            Mobile nav, footer year, callback form
assets/favicon.svg    Favicon
.github/workflows/pages.yml   GitHub Pages deployment
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

Every push to `main` triggers `.github/workflows/pages.yml`, which publishes the site to GitHub Pages.

One-time setup on GitHub: go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.

## Before going live

Replace these placeholders:

- Phone number `0000 000 0000` / `+440000000000` (in `index.html`)
- Email `hello@stantuition.co.uk` (in `index.html`, `privacy.html`, `js/main.js`)
- Centre address and the areas you serve (Contact section and the "Where are you based?" FAQ)
- Timetable session times
- Review cards: add real parent reviews only
- Privacy policy wording

The callback form opens the visitor's email app because GitHub Pages can't process forms. If you want submissions to arrive without the visitor needing an email client, connect a form service such as Formspree.
# stan-tuition
