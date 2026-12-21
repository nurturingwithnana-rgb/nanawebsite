# Nurturing with Nana website

## Saving changes
After every change to the site, commit it and push it to GitHub
(`origin`, branch `main`, repo nurturingwithnana-rgb/nanawebsite) in the same turn.
Use a short, plain commit message describing the change.

## Updating the live site
After making any change, ask the user: "Do you want to update the live site?"
They answer yes or no. Only on "yes":
1. `npm run build` to check it builds.
2. `git push origin main:live`. The live site is hosted on Cloudflare
   (worker "nanawebsite", settings in `wrangler.jsonc`), which deploys the
   `live` branch. `main` is only the saved work and is never deployed.
   Addresses: https://nurturingwithnana.org (custom domain) and
   https://nanawebsite.nurturingwithnana.workers.dev (Cloudflare's own address).
3. Also update the private claude.ai preview page in `.preview-artifact.json`.
On "no", leave the `live` branch as it is.
GitHub is still updated after every change, as above.

## Privacy
Keep `photos-original/` out of the repo (it is in .gitignore).
