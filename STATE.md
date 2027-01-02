# State

Updated January 1, 2027.

**Current task:** none. Step 1 is done, and no site code has changed.
**Next step:** step 2 in `SPEC.md`, turning on an address for each branch. It's a setting in Cloudflare, so Kitto does it or says yes to it first.

## Finished

- Step 1: state files and the session hook.

## Decisions

Kitto's.

1. **itskitto.dev is a personal page,** for anyone who wants to learn about Kitto.
2. **The look is Lamplight,** in the Vintage Charm palette, with the matching post, project, writing, contact and wrong address pages.
3. **Accessibility is very important,** and every animation needs a version for reduced motion.
4. **The subpages share one footer.** The homepage keeps its own.
5. **Kitto builds "systems",** and the title is "software engineer and business operations consultant".
6. **The email is kitto@itskitto.dev and the X account is itskitto_dev.**
7. **Greenline leaves the site.** Kitto removes it.
8. **The bookshelf holds plain books for now.** Later, visitors can open them and see what Kitto has read.
9. **Site code starts only when Kitto says so,** and the README stays as it is.

## Still to decide

| Question | Needed by |
| --- | --- |
| The name in page titles | Step 4 |
| Should visitors get a "Keep the room still" switch? | Step 5 |
| When does Greenline leave? | Step 11 |
| Is the projects list design right? | Step 13 |
| What hangs on the homepage wall once Greenline is gone? | Step 16 |
| Which books go on the shelf? | Any time |

## Suggested, not decided

- Keep Resend and Turnstile for the contact form.
- Build on the `lamplight` branch and merge once, at the end.

## Known issues on the current site

- The contact form's Send button stays hidden if the spam check fails or doesn't load. Step 3.
- The contact page links to `x.com/itskitto`, and the form sends to the old email address. Step 3.
- `/card` and any wrong address open a plain "404: Not found" page. Step 15. What `/card` should show is Kitto's call.
- Wrangler's local cache is committed under `.wrangler/state`, though `.gitignore` lists the folder. Step 19.
- There are no automated tests. `pnpm build` is the only check.

## How it deploys

- Cloudflare builds every push. `main` goes live by itself, even when only a text file changed. Other branches are built but not published.
