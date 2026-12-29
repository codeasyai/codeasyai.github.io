# Codeasy AI

A bilingual personal site, designed for GitHub Pages. / 中英双语个人技术主页。

## Run locally / 本地预览

```sh
python3 site-source/build.py
python3 -m http.server 8000
```

Open http://localhost:8000/ or http://localhost:8000/en/.

## Maintain / 维护

- Edit the Chinese and English content and article in `site-source/build.py`.
- Edit the visual design in `assets/style.css`.
- Run the build script and commit both source and generated HTML.
- WeChat account and QR code are intentionally not published until real information is supplied.
- This site uses ordinary static HTML and CSS, with no runtime libraries or external tracking.

## Deploy / 部署

In repository **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then Save. GitHub Pages serves the generated HTML directly. Future changes on main are deployed automatically.

Home: https://codeasyai.github.io/
