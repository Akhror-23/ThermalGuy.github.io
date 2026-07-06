# Akhrorbek Narmatov — Personal Website

A single-page portfolio: Swiss-typography hero, scroll-scrubbed 300-frame background
animation, and CV sections that reveal on scroll with adaptive ("chameleon") text color.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site: design (CSS) + behavior (JS). Builds its content from `data.js`. |
| `data.js` | **All CV content** — jobs, education, publications, skills, contacts. Edit this to update the site. |
| `Frames/` | 300 JPG frames of the background animation (scrubbed by scroll position). |
| `frames.html` | The original standalone frame-scrub animation (kept for reference). |

## Update the content

1. Open `data.js` and edit (or ask Claude Code: *"add my new publication to the site"*).
2. Check locally: `python3 -m http.server 8080` → http://localhost:8080
3. Publish:

```bash
git add -A
git commit -m "Update CV content"
git push
```

GitHub Pages redeploys automatically ~1 minute after each push.

## First-time publish (GitHub Pages)

1. Create a free account at https://github.com (e.g. username `akhrorbek`).
2. Authenticate the GitHub CLI (one time):
   ```bash
   gh auth login --web
   ```
3. Create the repo and push (run from this folder). Naming the repo
   `<username>.github.io` gives the cleanest URL and enables Pages automatically:
   ```bash
   gh repo create <username>.github.io --public --source=. --push
   ```
4. Enable Pages (only needed if the repo is NOT named `<username>.github.io`):
   ```bash
   gh api repos/<username>/<repo>/pages -f "source[branch]=main" -f "source[path]=/"
   ```
5. Your site is live at `https://<username>.github.io` — add it to the
   **Contact info → Website** and **Featured** sections of your LinkedIn profile.

## Design system knobs

- **Background visibility**: the scrim alpha in `#bg-scrim` (currently `0.55`);
  mirror the value in `sampleFrame()` so the chameleon text sees the same thing.
- **Chameleon thresholds**: `0.44` / `0.52` in `updateAdaptive()` (hysteresis pair).
- **Scroll feel**: the `0.085` lerp factor in `raf()` (lower = floatier).
- **Type scale**: hero title `clamp(48px, 12.6vw, 258px)`; section titles
  `clamp(34px, 6vw, 88px)`.

Design: "Exaggerated Minimalism" (Archivo / Space Grotesk, monochrome + blue accent),
generated with the ui-ux-pro-max skill.
