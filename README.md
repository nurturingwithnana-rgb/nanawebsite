# Nurturing with Nana — React site (frontend only)

Vite + React. No backend; the newsletter form is UI only.

```bash
scripts/preview.sh   # installs dependencies, starts http://localhost:5173, opens your browser
npm run build        # outputs to dist/
```

In Claude Code, type `/preview-site` to do this for you (in a cloud session it also
refreshes the private preview page at the link saved in `.preview-artifact.json`).

## Customize
- **Dates, prices, topics, links, Venmo handle:** all in `src/data.js`.
- **Brand fonts:** add `RusticPrinted.woff2` and `Apricots.woff2` to `public/fonts/`.
  Until then the site uses Gochi Hand and Sacramento from Google Fonts.
- **Hero photo:** in `src/App.jsx` (Hero), replace `<Strawberry />` with `<img src="/nana.jpg" alt="Nana" />`
  and put the image in `public/`.
- **Colors:** the brand tokens are at the top of `src/styles.css`.
- **Icons:** inline SVGs in `src/components/Icons.jsx`. Set your social links in the `socials` array.

## Watercolor photo
The front-page painting is `src/assets/family-watercolor.webp`, made from `photos-original/`:

```bash
python3 scripts/cutout.py photos-original/family.jpg photos-original/family-cutout.png   # remove background
# faceless "family portrait" style (current front page); face boxes are in family-faces.json
python3 scripts/faceless_watercolor.py photos-original/family-cutout.png src/assets/family-watercolor.webp photos-original/family-faces.json 1400
# or the earlier realistic watercolor
python3 scripts/watercolor.py photos-original/family-cutout.png src/assets/family-watercolor.webp 1400
```
The olive branches and "Our Family" caption are drawn by `src/components/OliveBranches.jsx`.
(needs `pip install "rembg[cpu]" "opencv-python-headless<5"`; the cutout model is ~900 MB on first run)
