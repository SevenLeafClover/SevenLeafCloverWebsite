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

## Layout

- `src/app/App.tsx` — the page and all its sections
- `src/app/LazyVideo.tsx` — muted looping video that only downloads when scrolled into view
- `src/assets/` — optimized images (WebP) and videos (WebM + MP4 fallback) used by the page
- `public/` — files served as-is: favicons, `og-image.jpg` (social preview), `robots.txt`, `sitemap.xml`, and `power-up-survivors/` (a redirect page)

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
