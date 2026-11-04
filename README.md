# AWAVA website

Public site for AWAVA, served at https://awava.hk/ by GitHub Pages. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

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

Pushing to `main` runs `.github/workflows/static.yml`, which deploys the `site` folder. In the repository settings, set **Pages > Source** to **GitHub Actions** and the custom domain to `awava.hk`.

## DNS for awava.hk

At the domain registrar, add these records:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | the repository owner's `<name>.github.io` |
