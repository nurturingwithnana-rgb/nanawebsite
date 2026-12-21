---
name: preview-site
description: Preview the Nurturing with Nana website in a browser. Installs dependencies, starts the live-reloading dev server, and shows the site, either opened in the user's browser (on their computer) or as the private preview page at a claude.ai link (in a cloud session), plus screenshots. Use when the user says "preview site", "show me the site", "pull it up", or asks to see their latest edits.
---

# Preview site

Shows the current state of this project's website so the user can look at it and ask for changes.
Run every step from the project root (the folder holding `package.json`).

## 1. Start the preview server

```bash
scripts/preview.sh
```

The script:
- runs `npm install` when `node_modules` is missing or older than `package.json` (Node.js and npm must be installed; if `npm` is not found, tell the user to install Node.js LTS from nodejs.org, or install it yourself when running in a Linux container),
- starts `vite` on port 5173 in the background (reuses it if already running; log in `.preview-server.log`),
- opens the default browser at http://localhost:5173 when a desktop is available.

The dev server live-reloads, so any edit to `src/` shows up in the open browser tab right away.
Pass a different port as the first argument if 5173 is taken.

## 2. Show the user the site

**On the user's own computer** (the script opened a browser): tell them the site is open at http://localhost:5173 and that it updates as you edit.

**In a cloud session** (the script printed "No desktop browser here"): localhost is not reachable from the user's screen. Instead:

1. Build: `npx vite build`
2. Update the private preview page from `dist/`. Read `.preview-artifact.json` for the slug, call `list_files` on it, then call `publish_files` with that slug, `mode: "replace"`, and every file under `dist/` except `dist/fonts/README.md` (`index.html` plus each file in `dist/assets/`, each with `as` set to its path relative to `dist/`). Get `base_version` from `get_artifact` first. If no slug is saved yet, create the page with title "Nurturing with Nana" and icon "home", then save the slug and url to `.preview-artifact.json`.
3. Give the user the page link from `.preview-artifact.json`. It is private to them until they share it.

## 3. Screenshots (always)

```bash
node scripts/screenshot.cjs http://localhost:5173 <scratchpad-dir>            # full page + phone
node scripts/screenshot.cjs http://localhost:5173 <scratchpad-dir> "#courses" # one section
```

Section ids: `#about`, `#topics`, `#webcasts`, `#courses`, `#contact`.
Look at the screenshots yourself and fix anything broken (overlaps, wrapping, cut-off text) before reporting. Send the user the desktop screenshot with SendUserFile when they can't open the live page.

## 4. Making changes

- Text, dates, prices, topics, links: `src/data.js`
- Page sections: `src/App.jsx`; header: `src/components/Header.jsx`
- Colors, fonts, spacing: `src/styles.css` (brand colors are at the top)

After edits, repeat step 2 (cloud) or just let the browser reload (local), and take fresh screenshots.
