# Birthday Website Template

An interactive, customizable birthday greeting website built with plain HTML, CSS, and JavaScript. No build tools or frameworks required.

All personal photos, names, dates, and messages have been replaced with clean placeholders and local GIFs/stickers so you can customize it for anyone.

## <img src="assets/icons/image.svg" width="18" height="18" align="absmiddle" alt=""> Preview

![Home Screen Preview](assets/home-screen.png)

## <img src="assets/icons/sparkles.svg" width="18" height="18" align="absmiddle" alt=""> Features

- <img src="assets/icons/sparkles.svg" width="14" height="14" align="absmiddle" alt=""> **Intro Card** with typewriter greeting, stickers, and Day / Starry Night mode toggle
- <img src="assets/icons/mail.svg" width="14" height="14" align="absmiddle" alt=""> **Interactive Envelope** with a typewriter birthday note and stamp animation (click the heart seal 5 times for a hidden secret note)
- <img src="assets/icons/calendar.svg" width="14" height="14" align="absmiddle" alt=""> **Memory Timeline** with a live day counter, stacked flip-card deck, spread/open-all controls, and local GIFs/images ready to swap with your own photos
- <img src="assets/icons/image.svg" width="14" height="14" align="absmiddle" alt=""> **Memories Gallery** polaroid carousel with a click-to-zoom lightbox
- <img src="assets/icons/heart.svg" width="14" height="14" align="absmiddle" alt=""> **Reasons Flip Cards & Love Meter** using local GIFs (no broken external GIF links)
- <img src="assets/icons/music.svg" width="14" height="14" align="absmiddle" alt=""> **Music Playlist & Background Music** with a floating mute/play toggle that automatically pauses background music while a playlist track plays
- <img src="assets/icons/star.svg" width="14" height="14" align="absmiddle" alt=""> **Final Celebration Screen** with fireworks animation and replay button

## <img src="assets/icons/folder.svg" width="18" height="18" align="absmiddle" alt=""> Project Structure

```text
.
├── index.html          # Main birthday website
├── index2.html         # Alternate variant with optional card-pic-1..8.jpg upload slots
├── style.css           # Day & Starry Night styles (clean pastel palette)
├── script.js           # Animations, flip cards, counter, audio & lightbox logic
├── assets/
│   ├── home-screen.png # Home screen preview shown above
│   ├── bg-music.mp3    # Background instrumental track
│   ├── music1–3.mp3    # Playlist tracks
│   ├── music1–3.jpg    # Playlist cover artwork
│   ├── hug.gif         # Local GIFs and stickers used across sections
│   ├── cute-vibes.gif
│   ├── forever.gif
│   ├── just-us.gif
│   ├── sticker1.gif
│   ├── sticker2.png
│   ├── hum.png
│   └── icons/          # SVG icons used in this README
├── .github/
│   └── FUNDING.yml     # GitHub Sponsors configuration
├── .vscode/
│   └── settings.json   # Live Server port config (5501)
└── *.py                # Legacy HTML card helper scripts
```

## <img src="assets/icons/terminal.svg" width="18" height="18" align="absmiddle" alt=""> Run Locally

Using Python:

```bash
python3 -m http.server 5501
```

Then open [http://localhost:5501](http://localhost:5501) in your browser.

Or open the folder in VS Code and start **Live Server** (configured to port `5501` in `.vscode/settings.json`).

## <img src="assets/icons/sliders.svg" width="18" height="18" align="absmiddle" alt=""> Customization

1. **Greeting, Letter & Secret Note** — Edit the text and `data-text` attributes in `index.html`:
   - Intro greeting & preview text (`#intro-card`)
   - Envelope note (`#typing-text`)
   - Secret note (`#secret-mission-container`)
   - Final celebration heading (`#final-surprise-container`)
2. **Memory Timeline Photos & Notes** — In `#how-we-met-container` inside `index.html`:
   - Replace each card's `src` (currently local GIFs/images) with your own photo in `assets/`
   - Remove `class="calendar-asset"` on cards using real photos so they fill the card edge-to-edge (`object-fit: cover`)
   - Update `.calendar-date` labels and `.calendar-typewriter` `data-text` notes
3. **Counter Start Date** — Update `startDate` inside `updateLoveCounter()` in `script.js`:
   ```js
   const startDate = new Date('2026-01-01T00:00:00');
   ```
4. **Music & Covers** — Replace `assets/bg-music.mp3`, `assets/music1–3.mp3`, and `assets/music1–3.jpg`, then update the song titles/descriptions in `index.html`.
5. **Alternate Variant (`index2.html`)** — Drop `card-pic-1.jpg` through `card-pic-8.jpg` into `assets/` to populate the optional picture frames on the front of each card.

## <img src="assets/icons/heart.svg" width="18" height="18" align="absmiddle" alt=""> Sponsor

If you found this template helpful, you can support the project via [GitHub Sponsors](https://github.com/sponsors/dr5t).

## <img src="assets/icons/info.svg" width="18" height="18" align="absmiddle" alt=""> Notes

- All images, GIFs, and audio are loaded locally from `assets/` (only Google Fonts and the subtle CSS grain overlay texture are loaded externally).
- If you cloned this repository with its original Git history and plan to publish it publicly, create a fresh Git commit/repo first so old upstream commits are not carried over.
