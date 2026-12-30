# Augsphere Technology Inc.

Marketing site for [augsphere.io](https://augsphere.io/). Built with Next.js and exported as static files for GitHub Pages.

## Local

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Test the production build

Stop the dev server first.

```bash
npm run build
npm run preview
```

The finished site is in `out/`, served at http://localhost:3000.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `out/` to GitHub Pages. Pull requests run the build only.

In GitHub, **Settings → Pages → Source** must be set to **GitHub Actions**.

## Contact form

The form sends submissions to the Formspree endpoint in `src/lib/site.ts`. Submissions from your local machine are delivered too.

## Editing copy

Page content lives in `src/lib/content.ts`. Company details live in `src/lib/site.ts`. Brand images live in `public/brand/`.

## Legal

`/privacy` and `/terms` are plain starting points for this website. Have counsel review them before you rely on them.
