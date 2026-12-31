# State

Updated December 31, 2026.

**Current task:** none. The plan is written and no site code has changed.
**Next step:** step 1 in `SPEC.md`, turning on an address for each branch. It's a setting in Cloudflare, so Kitto does it.

## Finished

- Homepage design approved. Pictures are in `docs/design/`.
- Plan, state files and session hook.

## Decisions

Kitto's, with the reason for each.

1. **The page is for owners who are missing leads.** Finding where leads get lost is the offer, not running ads.
2. **The ravens are black, and the palette covers the rest of the site.** Ocean Breeze, from Coolors.
3. **Headline: "A customer calls. Then what?"**
4. **The form sits right under the ravens.** It follows from the step a visitor picks.
5. **The page says "estimate", not "quote".**
6. **The reason to hire Kitto is software experience.** Project and open source links are left off the homepage.
7. **No site code until Kitto says so,** and the README stays as it is.

## Suggested, not decided

- Keep the current stack and add no packages.
- Build on one branch, `new-homepage`, and merge once at the end.
- Fix today's contact form first, in its own pull request.

## Known issues on the current site

- The contact form's Send button stays hidden if the Cloudflare check fails or doesn't load. Step 2.
- `/card` opens a "404: Not found" page, and so does any wrong address, because there's no page for that. Step 9 adds one. What `/card` should show is Kitto's call.
- The contact page links to `x.com/itskitto`, and the homepage links to `x.com/itskitto_dev`.
- The contact page still says "April 2026".
- Wrangler's local cache is committed under `.wrangler/state`, though `.gitignore` lists the folder. It holds nothing private and can be removed.
- There are no automated tests. `pnpm build` is the only check.

## How it deploys

- Cloudflare builds every push. `main` goes live by itself, even when only a text file changed. Other branches are built but not published.
- The Worker also needs `TURNSTILE_SECRET_KEY` and `RESEND_API_KEY`, which live in Cloudflare and never in this repo.
