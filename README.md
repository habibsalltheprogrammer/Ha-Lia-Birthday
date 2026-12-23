# Ha~Lia’s Birthday Surprise

## Run locally
    python3 -m http.server 8000
Then open http://localhost:8000

## Deploy to Vercel
- Website: put this folder in a **private** GitHub repo, then on vercel.com choose Add New → Project → import it. Framework preset: Other. No build command.
- Terminal: `npm i -g vercel`, then run `vercel --prod` inside this folder.

Anyone who has the live link can see the photos. Search engines are asked not to index it.

## Change things
- Photo: replace `assets/photos/photo-NN.jpg` and `thumb-photo-NN.jpg`; update width/height in `index.html`.
- Caption: edit the `<figcaption>` in `index.html`.
- Song: replace `assets/audio/our-song.mp3`; edit the title in `index.html`.
- Anniversary date: `target` in `js/script.js`.

Keep your original photos; these are resized web copies.

## Upgrade notes
- Falling emojis: `loves`, `limit` and the 1100 ms timing are in `js/script.js`.
- New styling is in the “Romantic upgrade” block at the end of `css/style.css`.
- To update an existing Vercel site, replace the files in the same folder or repo, then run `vercel --prod` (or push to GitHub).
