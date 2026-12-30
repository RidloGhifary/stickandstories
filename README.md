# Stick & Stories

A static site with no build step.

## Your art
Drop these into `assets/` using these exact names. Until you do, placeholder art shows.

| File | Used for | Size |
|---|---|---|
| `banner.jpg` | Hero backdrop (keep important art near the middle: phones crop the sides) | 1600 x 900, under 300 KB |
| `avatar.png` | Round channel avatar | 512 x 512 |
| `ep-musa.jpg` | Musa episode thumbnail | 1280 x 720 |
| `short-1.jpg` to `short-4.jpg` | Optional covers for the short clips | 720 x 1280 |

Names are case-sensitive once deployed.

## Weekly episode
1. Add the thumbnail to `assets/`.
2. In `content.js`, copy an episode block, paste it at the top of the list and edit it.
3. Deploy. The top block becomes the featured episode.

## Before launch
- `content.js`: set your real `email`,
  and check the four short-chapter titles match their clips.
- Replace every `https://example.com` in `index.html`, `robots.txt` and `sitemap.xml`
  with your real address. Share previews will not show an image until you do.
- The share card is `assets/og-image.jpg` (1200 x 630). Replace it to use your own art.
  Icons: `favicon-32.png`, `apple-touch-icon.png` (180), `icon-512.png`.

## Preview
Run `python3 -m http.server` in this folder and open http://localhost:8000.
(The YouTube player may refuse to play if you open index.html as a file.)

## Deploy
- **Cloudflare Pages:** create a Pages project, upload this folder. No build command.
- **Vercel:** import the repo with framework preset "Other". No build command.
- **GitHub Pages:** push these files to a repo, then Settings > Pages > deploy from branch.
