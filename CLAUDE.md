# Rules for this repo

`SPEC.md` is the plan. `STATE.md` is where the work stands, and a hook prints it when a session starts.

This repo is public. Keep anything private out of files, commits, issues and pull requests.

## Every session

- Start a step only when Kitto says to. Do one step, then stop.
- Before each step, say its goal, why it's next and which files it touches.
- Commit once per step, after the eight checks in `SPEC.md` pass. Say which ones you couldn't run.
- Update `STATE.md` in the same commit: finished steps, decisions, next step. Keep it under 8,000 characters, because the hook's output gets cut when it's long.
- Record only decisions Kitto has made. Change `SPEC.md` only when Kitto changes the plan.

## Code

- Build only what was asked, in simple, explicit code Kitto can troubleshoot. Ask before scaffolding or adding a package.
- Astro components by default. React only where a piece needs state, like the tearing lamps.
- Modern plain CSS: cascade layers, custom properties, logical properties, fluid sizes. No Tailwind or component libraries.
- Build the still version first. Put movement under `[data-motion='on']`, never in a `prefers-reduced-motion` query, and hover styles inside `(hover: hover)`. The Motion section of `SPEC.md` says why.
- Let the words set the size. Titles and descriptions come from the posts and projects and can be any length, so no fixed heights, and no space that depends on anything a visitor can't see.
- Page copy is in Kitto's voice: first person, warm and plain, with no em dashes. Don't add claims, clients or numbers.

## Safety

- Never push to `main` or merge into it. A push there publishes the site.
- Never edit `README.md` unless Kitto asks. It's also their GitHub profile.
- Never commit secrets or `.env` files.
- Ask before anything that costs money, deploys, deletes or changes a setting in Cloudflare. Other projects share the account.

## Commands

- `pnpm dev`: the site on your computer
- `pnpm build`: the only automatic check
