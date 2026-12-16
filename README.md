# Braga — Portfolio

Personal portfolio of João Pedro Braga da Silva. Plain HTML, CSS and vanilla JS: no frameworks, no build step.

```
index.html            home: GIF cover → About → Projects → Publications
project.html          ONE template for every project page (project.html?id=<id>)
404.html              custom "no return signal" page (self-contained; GitHub Pages uses it automatically)
style.css             all styles (light/dark, reduced-motion aware)
script.js             renders cards, project pages, publications, lightbox
favicon.svg           "JB" favicon
data/projects.js      ← PROJECT DATA
data/publications.js  ← PUBLICATION DATA
assets/img/           web-optimized images (cover.gif = cover background)
tools/add-image.sh    resize/compress a photo into assets/img/ (originals untouched)
```

> The data lives in `.js` files (not `.json`) so the site also works when `index.html` is opened
> directly from disk, where browsers block `fetch()` of local JSON.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Images

```bash
# project photo (max 1600 px wide, JPEG q82, EXIF stripped)
tools/add-image.sh "FOTO_PROJETOS/IC-UAV/20250417_192031.jpg" verlab-uav-depth-camera

# profile photo for the About section — must be named "profile" (portrait 4:5 looks best)
tools/add-image.sh "FOTO_PROJETOS/Embraer/20250618_170159.jpg" profile 900
```

## Cover

The cover background is `assets/img/cover.gif` (currently the orbit GIF). To change it, replace that file (smaller loads faster).

Missing images never break the page: the profile shows the initials "JB", the cover falls back to
the gradient, and projects show a "Photo coming soon" placeholder.

## Add a project

1. Optimize its photos with `tools/add-image.sh` (see above).
2. Add an entry to the array in `data/projects.js`:

   ```js
   {
     id: "esp32-weather-station",            // unique, lowercase-hyphens; used in the URL
     title: "ESP32 Weather Station",
     short: "One or two sentences for the card.",
     summary: [                               // one string per paragraph: problem → what I did → results
       "The problem…",
       "What I did…",
       "Results…",
     ],
     cover: { src: "assets/img/esp32-station.jpg", alt: "Describe the photo" },  // or null
     gallery: [                               // optional, shown at the bottom, opens in a lightbox
       { src: "assets/img/esp32-pcb.jpg", alt: "Custom PCB with the ESP32 module" },
     ],
     role: "Hardware & firmware",            // not shown on the page for now
     period: "2026",                          // shown on the card
     results: [                               // optional bullets, ideally with numbers
       "6 months of continuous logging",
       "< 40 mA average consumption",
     ],
     tags: ["Embedded", "IoT"],                 // topics (green)
     skills: ["ESP32", "KiCad", "MQTT"],        // tools / skills (outlined)
     links: {                                 // optional; any key works, these get nice labels:
       github: "https://github.com/…",        // github, paper, video, website, demo, slides, pdf
       video: "https://youtube.com/…",
     },
   },
   ```

3. That's it: the card appears on the home page and the page exists at `project.html?id=esp32-weather-station`.
   No new HTML file is needed.

- Array order = card order. Delete a `{ … }` block to remove a project.
- `draft: true` shows a "Draft" notice on the project page. Remove it once the text is final.
- Don't change an `id` after publishing, or old links will break.

## Add a publication

Add an entry to `window.PUBLICATIONS` in `data/publications.js` (newest first):

```js
{
  authors: ["A. Colleague", "J. P. B. da Silva", "M. Advisor"],
  title: "Paper title",
  venue: "IEEE Latin American Robotics Symposium (LARS)",
  year: 2026,
  status: "published",          // "published" | "accepted" | "under-review" | "in-preparation"
  thumb: { src: "assets/img/pub-teaser.jpg", alt: "Teaser figure" },  // optional, 4:3
  links: {                       // shown as [paper] [arxiv] [code] [video] …
    paper: "assets/papers/my-paper.pdf",  // the title links here too
    arxiv: "https://arxiv.org/abs/…",
    code: "https://github.com/…",
    video: "https://youtube.com/…",
    doi: "10.1109/LARS00000.2026.000000", // identifier or full URL
  },
},
```

Thumbnails: `tools/add-image.sh figure.png pub-teaser 600`.
Your name is shown in **bold** when it matches one of the spellings in `window.MY_AUTHOR_NAMES`
(at the top of the same file). Add every spelling you publish under. Buttons only appear for the links
you fill in.

## Contact links

GitHub, LinkedIn and email are in the About section of `index.html` (`.contact-links`).

## 404 page

`404.html` is served by GitHub Pages for any missing URL. The local `python3 -m http.server` doesn't do
that, so preview it at http://localhost:8000/404.html.

## Deploy on GitHub Pages

The folder is already a git repository (branch `main`):

```bash
git add -A
git commit -m "Portfolio"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
The site goes live at `https://<user>.github.io/<repo>/`, or `https://<user>.github.io/` if the repo is
named `<user>.github.io`. All paths are relative, so both work.

> `FOTO_PROJETOS/` (original photos and videos, some over 100 MB) is in `.gitignore` and is **not**
> uploaded. Only the optimized copies in `assets/img/` are published.
