# Nurturing with Nana website

## Saving changes
After every change to the site, commit it and push it to GitHub
(`origin`, branch `main`, repo nurturingwithnana-rgb/nanawebsite) in the same turn.
Use a short, plain commit message describing the change.

## Updating the live site
After making any change, ask the user: "Do you want to update the live site?"
They answer yes or no. Only on "yes":
1. `npx vite build`, then `touch dist/.nojekyll`.
2. Copy `dist/` into a fresh folder, `git init -b gh-pages`, commit, and
   force-push it to the `gh-pages` branch of the repo. GitHub Pages serves that
   branch at https://nurturingwithnana-rgb.github.io/nanawebsite/
3. Also update the private claude.ai preview page in `.preview-artifact.json`.
On "no", leave the live site as it is.
GitHub is still updated after every change, as above.

## Privacy
Keep `photos-original/` out of the repo (it is in .gitignore).
