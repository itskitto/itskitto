# State

Updated January 1, 2027.

**Current task:** none.
**Next step:** Kitto looks at step 4 on a phone. Then step 5 in `SPEC.md`, which needs Kitto's yes to the "Keep the room still" switch.

## Finished

- Step 1: state files and the session hook.
- Step 2: each branch has its own address, `https://<branch>-itskitto.itskitto.workers.dev`. Anyone with the address can open it. A branch needs a push after January 1, 2027 to get one.
- Step 3: skipped. Kitto closed pull request 3, so today's contact page stays as it is until step 14 replaces it. The working fix is on the `fix-contact` branch.
- Step 4: the base. `RoomLayout.astro` holds the walls, type, menu and skip link, and each page picks a wall. Test pages are at `/test/green`, `/test/sand`, `/test/plum` and `/test/ink`. Not checked yet: a real iPhone, VoiceOver, and a device with reduced motion on.

## Decisions

Kitto's.

1. **itskitto.dev is a personal page,** for anyone who wants to learn about Kitto.
2. **The look is Lamplight,** in the Vintage Charm palette, with the matching post, project, writing, contact and wrong address pages.
3. **Accessibility is very important,** and every animation needs a version for reduced motion.
4. **The subpages share one footer.** The homepage keeps its own.
5. **Kitto builds "systems",** and the title is "software engineer and business operations consultant".
6. **The email is kitto@itskitto.dev and the X account is itskitto_dev.**
7. **Page titles say Kitto Khrangtong.**
8. **Greenline leaves the site.** Kitto removes it.
9. **The bookshelf holds plain books for now.** Later, visitors can open them and see what Kitto has read.
10. **Site code starts only when Kitto says so,** and the README stays as it is.

## Still to decide

| Question | Needed by |
| --- | --- |
| Should visitors get a "Keep the room still" switch? | Step 5 |
| When does Greenline leave? | Step 11 |
| Is the projects list design right? | Step 13 |
| What hangs on the homepage wall once Greenline is gone? | Step 16 |
| Which books go on the shelf? | Any time |

## Suggested, not decided

- Keep Resend and Turnstile for the contact form.
- Build on the `lamplight` branch and merge once, at the end.

## Notes from step 4

- The old pages still use `BaseLayout.astro` and `global.css`. Nothing in `styles/room/` reaches them.
- Link underlines on the dark walls use a lighter rust, `#e87028`. The palette's rust is too dim there, at 2.5 to 1 on green.
- Astro only turns off its page fades for reduced motion when a page uses a `transition:` attribute. `base.css` does it for every new page.
- `astro.config.ts` now sets the site's address, so shared links can show `public/share.jpg`.
- Delete `src/pages/test/` before going live, in step 19.

## Known issues on the current site

- The contact form's Send button stays hidden if the spam check fails or doesn't load. Step 14.
- The contact page links to `x.com/itskitto`, and the form sends to the old email address. Step 14.
- `/card` and any wrong address open a plain "404: Not found" page. Step 15. What `/card` should show is Kitto's call.
- After a failed send, the spam check isn't reset, so sending again can fail until it renews. Step 14.
- The spam check shows an error on branch addresses, so the form can't send from them. It looks like it only accepts the real domain.
- Wrangler's local cache is committed under `.wrangler/state`, though `.gitignore` lists the folder. Step 19.
- There are no automated tests. `pnpm build` is the only check.

## How it deploys

- Cloudflare builds every push. `main` goes live by itself, even when only a text file changed. Other branches are built and get their own address, but don't change the live site.
