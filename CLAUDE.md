# Nurturing with Nana website

## Saving changes
After every change to the site, commit it and push it to GitHub
(`origin`, branch `main`, repo nurturingwithnana-rgb/nanawebsite) in the same turn.
Use a short, plain commit message describing the change.

## Updating the live site
After making any change, ask the user: "Do you want to update the live site?"
They answer yes or no. Only on "yes", rebuild (`npx vite build`) and update the
site's page (for now the private claude.ai preview page in `.preview-artifact.json`;
once the site is hosted, the real host too). On "no", leave the live site as it is.
GitHub is still updated after every change, as above.

## Privacy
Keep `photos-original/` out of the repo (it is in .gitignore).
