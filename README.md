# AWAVA website

Public site for AWAVA, served at https://awava.github.io/ by GitHub Pages. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

## Edit

- All wording is in `site/index.html`. Each line of text appears twice, once with `lang="en"` and once with `lang="zh-Hant"`, so change both.
- Images are in `site/assets/`.
- Styles are in `site/styles.css`.

## Preview

```bash
python -m http.server 8765 --directory site
```

Then open http://localhost:8765.

## Publish

Pushing to `main` runs `.github/workflows/static.yml`, which deploys the `site` folder. In the repository settings, set **Pages > Source** to **GitHub Actions**.

## Custom domain

The site has no custom domain. If you buy one later, set it under **Pages > Custom domain** and add the DNS records GitHub lists there.
