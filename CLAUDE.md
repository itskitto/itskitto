# Rules for this repo

`SPEC.md` is the plan. `STATE.md` is where the work stands, and a hook prints it when a session starts.

This repo is public. Keep anything private out of files, commits, issues and pull requests.

## Every session

- Work on one step per session. When it's done, tell Kitto to clear the chat before the next one.
- Commit after each working step, once its checks pass.
- Update `STATE.md` in the same commit: current task, finished steps, decisions with reasons, next step. Keep it under 8,000 characters, because the hook's output is cut at 10,000.
- Record only decisions Kitto has made. Change `SPEC.md` only when Kitto changes the plan.

## How Kitto works

- Small steps that can be checked. Before each, say the goal, why it's next and which files it touches. Stop after each one unless told to continue.
- Build only what was asked, in simple, explicit code Kitto can troubleshoot. Ask before scaffolding or adding a package.

## Code

- Astro components by default. No React on the homepage.
- Modern plain CSS in the style of Kevin Powell and Andy Bell: cascade layers, custom properties, logical properties, fluid sizes. No Tailwind or component libraries.
- Gate hover styles by `(hover: hover)`, and give every animation a reduced motion version.
- Page copy is Kitto's voice: first person, warm and plain, with no em dashes. Don't add claims, clients or numbers.

## Safety

- Never edit `README.md` unless Kitto asks. It's also their GitHub profile page.
- Never push to `main` or merge into it. A push there publishes the site.
- Never commit secrets or `.env` files.
- Ask before anything that costs money, deploys, deletes or changes a setting in Cloudflare. Other projects share the account.

## Commands

- `pnpm dev`: the site on your computer
- `pnpm build`: the only automatic check
