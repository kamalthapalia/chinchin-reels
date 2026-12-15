# Chinchin Reels — Video Dashboard

Static dashboard for every generated vertical reel. No build step, no framework, no external requests.

**Live site:** https://kamalthapalia.github.io/chinchin-reels/

## What is here

| File | Use |
|---|---|
| `index.html` | Page layout |
| `styles.css` | All styles (dark theme, responsive, bundled pixel fonts) |
| `app.js` | Reel list, search, topic filter, sort, player modal, copy caption |
| `videos/` | The MP4 files shown in the library |
| `posters/` | 9:16 poster images for the cards |
| `fonts/` | `Press Start 2P` and `Silkscreen` (OFL) |

Current reels:

- **Cartoon Dinosaurs (HQ Test)** — `videos/hqtest.mp4` (10.0 s, 300 frames, 30 fps, 7.4 MB, sharp cartoon art with moving slides)
- **The Giants (Part 2)** — `videos/dino_part2.mp4` (60.0 s, 360 frames, 6 fps, 27.4 MB, moving slides)
- **Dawn of the Dinosaurs (Part 1)** — `videos/dino_part1.mp4` (60.0 s, 360 frames, 6 fps, 27.6 MB)
- **Space Travel in 33 Seconds** — `videos/space_reel.mp4` (33.3 s, 200 frames, 6 fps, 13.0 MB)
- **World War II in 40 Seconds** — `videos/ww2_reel.mp4` (40.0 s, 53.6 MB)
- **Why Do Prices Go Up?** — `videos/inflation_reel.mp4` (18.8 s, 9.5 MB)

## Add a new reel

1. Copy the MP4 into `videos/` (keep each file under 100 MB, the GitHub file limit).
2. Extract a 9:16 poster into `posters/`:
   `ffmpeg -ss 4.6 -i videos/your_reel.mp4 -frames:v 1 -vf "scale=540:-2" -q:v 3 posters/your_reel.jpg`
3. Add one object to `VIDEOS` at the top of `app.js` with its title, topic, duration, file, poster, tags and caption.
4. Commit and push to `main`. GitHub Pages deploys the site from the repository root.

## Local preview

```bash
python -m http.server 4173
# open http://127.0.0.1:4173/
```

The page also works when opened directly from `index.html`, except that copying the caption can fall back to a manual copy prompt on `file://`.

## Deploy notes

- Published with GitHub Pages from branch `main`, folder `/` (root).
- `.nojekyll` is present, so Pages serves the files as-is without Jekyll processing.
- Shared reel links work as `https://kamalthapalia.github.io/chinchin-reels/#reel=ww2`.
