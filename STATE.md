# State

Updated January 2, 2027.

**Current task:** none.
**Next step:** step 8 in `SPEC.md`, the post page, standing still. It needs Kitto's go-ahead.

## Finished

- Step 1: state files and the session hook.
- Step 2: each branch has its own address, `https://<branch>-itskitto.itskitto.workers.dev`. Anyone with the address can open it. A branch needs a push after January 1, 2027 to get one.
- Step 3: skipped. Kitto closed pull request 3, so today's contact page stays as it is until step 14 replaces it. The working fix is on the `fix-contact` branch.
- Step 4: the base. `RoomLayout.astro` holds the walls, type, menu and skip link, and each page picks a wall. Test pages are at `/test/green`, `/test/sand`, `/test/plum` and `/test/ink`.
- Step 5: the "Keep the room still" switch, in the menu bar of every new page, and the motion tokens. The test pages have a candle and page fades to try it on.
- Step 6: the beaded thread, the confetti button, the shared footer and a spacing scale. All are on the test pages, and each test page has its own footer line.
- Step 7: the writing list, at `/posts`. It reads the posts' own titles, descriptions, dates and `readTime`.
- Not checked yet for steps 4 to 7: VoiceOver, high contrast mode, and a device with reduced motion really on. Reduced motion was only checked with a pretend setting. Kitto opened step 5 on an iPhone, and the page looked right. Kitto tried step 6 and called it perfect.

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
10. **Visitors get a "Keep the room still" switch.**
11. **Site code starts only when Kitto says so,** and the README stays as it is.
12. **Steps go straight to the `lamplight` branch,** with no pull request for each. Kitto merges once, at the end.
13. **The design is fluid with titles of any length.** Posts on the writing list sit the same distance apart.

## Still to decide

| Question | Needed by |
| --- | --- |
| When does Greenline leave? | Step 11 |
| Is the projects list design right? | Step 13 |
| What hangs on the homepage wall once Greenline is gone? | Step 16 |
| Which books go on the shelf? | Any time |

## Suggested, not decided

- Keep Resend and Turnstile for the contact form.
- The switch sits in the menu bar. On a phone it takes a line of its own.

## Notes from steps 4 to 7

- The old pages still use `BaseLayout.astro` and `global.css`. Nothing in `styles/room/` reaches them.
- Link underlines on the dark walls use a lighter rust, `#e87028`. The palette's rust is too dim there, at 2.5 to 1 on green.
- `base.css` turns off page fades in a still room, because Astro only does it for the device setting, and only on pages with a `transition:` attribute.
- The old pages don't know about the switch. Going to one still fades.
- `astro.config.ts` now sets the site's address, so shared links can show `public/share.jpg`.
- The footer goes in the layout's own slot: `<SiteFooter slot="footer" line="..." />`. That keeps it outside `<main>`.
- In the footer's design, the three plants sat small on the right on a phone. Now they fill the width.
- `<Thread>` and `<Confetti>` work anywhere on a page. Pick beads that show up on that wall.
- The post at the needle, "Leads and pipelines", is written in `src/pages/posts/index.astro`. Change it there when the next post changes.
- A new post needs `readTime`, or it hangs on the thread without beads.
- The posts themselves and the category pages still use the old design, until steps 8 and 19.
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
