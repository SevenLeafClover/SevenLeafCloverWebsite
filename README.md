# Seven Leaf Clover website

Source for [sevenleafclovergames.com](https://sevenleafclovergames.com): a single-page site built with React, Vite and Tailwind CSS v4.

## Develop

```sh
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Deploy

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).
`public/CNAME` sets the custom domain.

### XR-Trace tours (`/xrtrace/` and client previews)

The XR-Trace 360 viewer and its tours (~120 MB of video each) are **not stored in git**, so old versions never pile up.
Each tour is a single package in this repo's `xrtrace-tour` release, and the deploy workflow unpacks them:

- `xrtrace.tar` → the public demo at `/xrtrace/` (linked from the XR-Trace section)
- `preview--<name>--<code>.tar` → a hidden client preview at `/xrtrace/p/<code>/` (not linked, `noindex`;
  anyone with the link can open it, there is no password)

Don't delete that release. Publish the right scene in Unity first (XRTrace Studio › Publicar), then:

```sh
npm run publish:xrtrace                              # the demo
npm run publish:xrtrace -- --preview cliente-x       # a client preview (same link on every update)
npm run publish:xrtrace -- --list                    # links of the demo and every preview
npm run publish:xrtrace -- --remove-preview cliente-x
```

Each command replaces that tour's package and redeploys the site (a couple of minutes).
It needs GitHub CLI logged in once (`gh auth login`) and expects the viewer at
`../XR-Trace-Root/XRTrace/web-viewer` (or set `XRTRACE_VIEWER`). To only try the demo locally,
`npm run sync:xrtrace` copies it into `public/xrtrace/` (git-ignored), then `npm run build && npm run preview`.
## Languages

The site exists in English (`/`) and Spanish (`/es/`). All copy lives in `src/app/i18n.ts`:
edit a string there and both the page and its metadata follow.

`npm run build` builds the browser bundle, then pre-renders one HTML page per language
(`scripts/prerender.mjs`), so search engines and link previews see real content with the
right title, description, `hreflang` and `og:locale`. A visitor landing on `/` whose browser
is in Spanish (or who picked Spanish before) is sent to `/es/`; opening `/es/` directly always stays.

## Layout

- `src/app/App.tsx` — puts the sections together
- `src/app/sections/` — one file per section (Hero, RebelEngine, Banqueteers, Outsourcing, Team, Contact)
- `src/app/components/` — navigation, language switch, lazy video, shared styles
- `src/app/i18n.ts` — English and Spanish copy; `src/app/links.ts` — store, social and contact links
- `src/entry-server.tsx` + `scripts/prerender.mjs` — build-time rendering of `/` and `/es/`
- `src/assets/` — optimized images (WebP) and videos (WebM + MP4 fallback)
- `public/` — files served as-is: favicons, `og-image.jpg`, `robots.txt`, `sitemap.xml`, and `power-up-survivors/` (a redirect page)

## Adding images and video

Don't commit raw PNG exports or full-resolution trailers: they ship to every visitor.
Convert them first, for example with ffmpeg:

```sh
# image: resize to ~2x its displayed width and convert to WebP
ffmpeg -i input.png -vf "scale=1280:-2" -c:v libwebp -quality 80 output.webp

# muted background/loop video: WebM (VP9) plus an MP4 fallback for older Safari
ffmpeg -i input.webm -an -vf "fps=30,scale=1280:-2" -c:v libvpx-vp9 -b:v 1400k output.webm
ffmpeg -i input.webm -an -vf "fps=30,scale=1280:-2" -c:v libx264 -b:v 1800k -maxrate 1800k -bufsize 1800k -pix_fmt yuv420p -movflags +faststart output.mp4
```
