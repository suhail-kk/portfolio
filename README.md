# Suhail KK — Portfolio

React portfolio for software engineering projects, professional experience and photography.
Public URL: https://suhailkk.web.app/

## Development and validation

```sh
npm install
npm start
npm test -- --watchAll=false
npm run build
npm run check:build
```

The production build prerenders the portfolio into `build/index.html`. The browser hydrates that HTML to enable navigation, project expansion, the photo viewer and the contact form. Core content is readable before JavaScript loads. Development uses client rendering.

## Content and images

- Projects: `src/constants/projects.js`
- Photography and original dimensions: `src/constants/photography.js`
- Biography and experience: `src/App.js`
- Original photographs: `public/assets/images/photos/`

After adding or replacing photographs or the portrait, install Pillow locally and regenerate the delivery images:

```sh
python3 -m pip install Pillow
python3 scripts/optimize-images.py
```

This creates responsive WebP versions without changing originals. Gallery previews use 480px/960px versions; the full-size viewer uses 1600px versions. Photo dimensions preserve original compositions and reserve layout space.

Fonts are served locally from `public/assets/fonts/site/` with their OFL licenses. Font declarations are inlined during prerendering. The main portrait is preloaded; other photos load lazily. Community articles load when the reading section is nearby, with loading placeholders and an eight-second request timeout.

## SEO and hosting

Search and share metadata, canonical URL and Person/ProfilePage structured data live in `public/index.html`. `public/robots.txt` points to `public/sitemap.xml`. Keep these URLs consistent if the public domain changes. The sharing image is `public/social-preview.jpg`.

Firebase Hosting serves `build/`. Its configuration caches fingerprinted application bundles for a year, revalidates HTML, and caches other assets for a day. Unrecognized paths return a real 404. Local static servers do not apply these Firebase response headers.

Changes are not published by `npm run build` or by pushing to `master`. Follow [the deployment guide](DEPLOYMENT.md) to authenticate, validate and publish to Firebase Hosting. Search rankings and real-user performance depend on the published site; local Lighthouse results are lab measurements.
