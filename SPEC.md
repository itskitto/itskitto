# Spec: the new itskitto.dev

What we're building and what done looks like. Where the work stands is in `STATE.md`.

## What it is

Kitto's personal page, redesigned as a warm, lamplit room full of plants. It's for anyone who wants to learn about Kitto: people who might hire them, clients, and people who care about the same things, like software and lead pipelines.

It should feel elegant, and still fun and whimsical. Small animations answer the visitor, and nothing gets in the way of reading.

## The designs

These are private pages in Kitto's Claude account. Open them before building a step, and ask Kitto if one won't open.

- [Homepage, "Lamplight"](https://claude.ai/artifact/CoVoCfFrhYGkutEzf46X2E)
- [Post page, "By lamplight"](https://claude.ai/artifact/VPzqYWGMbJQnpkWc2Z9RvE)
- [Project page, "From the roots up"](https://claude.ai/artifact/YXS2t8d4vBwLzCyEL6YuGw)
- [Writing list](https://claude.ai/artifact/6tgNFv72UEMRF9U5Ga2Rim)
- [Projects list](https://claude.ai/artifact/QNTZToj9pwEKMbo8pCHSbc)
- [Contact page](https://claude.ai/artifact/DVZHNM7NRzYgw3HCWio6Ex)
- [Wrong address page](https://claude.ai/artifact/KuBYa5rJACQhTDqfHHUMta)

The comparison bars at the bottom of some designs are only for looking at versions. Don't build them.

**Colors:** [Vintage Charm](https://coolors.co/palette/04151f-183a37-efd6ac-c44900-432534) from Coolors: ink `#04151F`, green `#183A37`, sand `#EFD6AC`, rust `#C44900`, plum `#432534`.

**Type:** Elsie for headlines, Alegreya Sans for text, both served from the site.

## What stays the same

- **Stack:** Astro 6, MDX, Cloudflare Workers, Resend for email and Turnstile for spam. No new packages.
- **Addresses:** every page that works today still opens. The old category addresses lead to the writing list.
- **README:** untouched. It's also Kitto's GitHub profile.

## Every step has to pass these checks

1. With reduced motion on, nothing slides, swings, falls or loops, and every button still does something you can see.
2. With the keyboard alone, you can reach and use everything, and you can always see where you are.
3. VoiceOver reads the page in an order that makes sense, and says what each button does.
4. Text has a contrast of at least 4.5 to 1, large text 3 to 1, and the lines around form fields 3 to 1. Measure against the real background, glow included.
5. With JavaScript off, every word and link is still there.
6. Nothing runs off the side from 320 to 1920 pixels wide, or with text at 200%.
7. `pnpm build` finishes without errors.
8. Titles and descriptions can be any length. Try a one-word title, one that runs over several lines, and one long unbroken word, on a phone and a wide screen. Nothing overlaps, runs off the side or leaves an odd gap.

## Motion

Build the still version first. Movement is added on top, only when the room may move.

- `data-motion` on `<html>` says whether the room may move, `on` or `off`. It follows the device's reduced motion setting until the visitor presses "Keep the room still", and then it follows the switch.
- In CSS, movement goes under `[data-motion='on']`, or `:global([data-motion='on']) .flame` inside an Astro component. Don't use `@media (prefers-reduced-motion)` for it, because a media query can't see the switch.
- Scripts ask `canMove()` from `src/lib/motion.ts` before they move something. If it keeps moving, they ask again on every frame, or listen for `motionchange`, and stop.
- Without JavaScript there's no `data-motion`, so everything is still and the switch is hidden.
- `tokens.css` has four rhythms: `--motion-quick`, `--motion-fade`, `--motion-smooth` and `--motion-bouncy`. A fade is fine in a still room. The other three need `[data-motion='on']`.
- "Reduced motion" below means a still room, whether the device or the switch asked for it.

| What | With motion | With reduced motion |
| --- | --- | --- |
| Changing pages | Pages fade from one to the next | The new page appears |
| Beaded threads | Ring like a string when touched | Hang still |
| Hovers | A small bounce that settles back | A color or underline change |
| Woven lamps | Swing, and the light swings with them | Light fades on and off in place |
| Lamps on post headings | Light up and sway as you reach them | Fade on |
| Daylight cord | Tugs down and springs back | The page fades to daylight |
| The two tearing lamps | Flip one after the other | The same two states, with the caption explaining them |
| Sentences that grow | Words slide open | Words appear |
| "And you?" lamps | Swing and light | Light fades on, and the answer appears |
| Crooked frames | Swing straight | Sit straight at once |
| Plants you can water | A drop falls and the leaves sway | On the homepage the count goes up. On a project the plant shows a drop |
| Plants in the shared footer | Lean for a moment | Still |
| Hanging plants on the projects list | Swing for a moment | Hang still |
| Candle and its glow | Flickers | Lit and still |
| Steam, the book's page, the worm | Loop slowly | Still |
| Books | Slide up as you pass | Stay put, with an outline on the one you're on |
| Confetti | Bursts and falls | A few leaves fade in around the button, then out |
| Roots | Grow down to each tool | Already grown |
| The letter | Folds into an envelope, and a seal lands | The sealed envelope and the thank you appear |
| The raven | Blinks, hops and drops the page | Sits still, and the page fades away |

## Gaps in the designs to close

The designs aren't finished on accessibility. Each gap has the step that closes it.

| Gap | Where | Fix | Step |
| --- | --- | --- | --- |
| Some things move forever, and only the system setting stops them | Candles, steam, the book's page, the worm, the raven's blink | A "Keep the room still" switch in the menu bar | 5 |
| Some buttons do nothing with reduced motion on | Confetti, and watering a project's plant | Show a still result | 6, 11 |
| No link to skip past the menu | Project page, writing list, contact, wrong address | Add it to the shared layout | 4 |
| Lamp names are too faint: 4.2 to 1 | Homepage, "And you?" | Lighten the names | 17 |
| Menu text drops to about 4 to 1 in the brightest light | Posts, on a phone | Darken the wall behind the menu | 8 |
| Hint text is too faint by the candle: 4.4 to 1 | Contact, on a phone | Darken the hints | 14 |
| Lines under the form fields are too faint: 2.4 to 2.8 to 1 | Contact | Darken the lines | 14 |
| Errors come as one message, not tied to their fields | Contact | A message under each field, read out with it | 14 |
| The keyboard loses its place after asking the raven | Wrong address | Move focus to the message | 15 |
| The lamp cord comes before the heading | Wrong address | Put the heading first | 15 |
| Without JavaScript, small drawings in the sentences grow huge | Homepage | Set their size in CSS | 16 |
| Without JavaScript, the lamps stay dark and the roots aren't drawn | Posts, projects | Lamps start lit, and the tools stay a plain list | 9, 12 |

## Steps

One step at a time. Each ends with something to look at, one commit, and a stop. The next one starts when Kitto says so.

Steps 4 to 20 happen on the `lamplight` branch. Step 3 gets its own branch from `main`. File names are where we expect the work to go.

### Get ready

**1. Set up the state files**
- **Goal:** every session can pick up where the last one stopped.
- **Files:** `SPEC.md`, `STATE.md`, `CLAUDE.md`, `.claude/`
- **Check:** a new Claude Code session opens by printing `STATE.md`.

**2. Turn on an address for each branch**
- **Goal:** open unfinished work on a real iPhone.
- **Files:** none. It's a setting on the `itskitto` Worker in Cloudflare.
- **Check:** a test branch opens on a phone.

**3. Fix today's contact page**
- **Goal:** nobody loses a message while we build. Send stays hidden if the spam check fails to load.
- **Files:** `src/pages/contact.astro`, `src/pages/api/contact.ts`
- **Check:** with the spam check blocked, Send is still there and the page says how to email. Messages reach kitto@itskitto.dev, and the X link opens itskitto_dev.
- **Skipped** on January 1, 2027. Step 14 does this on the new page.

### Shared pieces

**4. Lay the base**
- **Goal:** an empty room with the right colors, type, menu and skip link.
- **Files:** `src/layouts/RoomLayout.astro`, `src/styles/room/`, `src/assets/fonts/`
- **Check:** a test page shows the menu and a skip link, and the old pages look the same as before. A shared link shows a title, a description and a picture.

**5. Build the still room switch**
- **Goal:** a visitor can stop all movement, whatever their device is set to. Kitto said yes.
- **Files:** `src/lib/motion.ts`, `src/components/StillSwitch.astro`
- **Check:** turn it on, change pages and reload. It stays on, and it follows the system setting until someone touches it.

**6. Make the beaded thread, the confetti and the shared footer**
- **Goal:** the three small pieces that several pages share.
- **Files:** `src/components/Thread.astro`, `src/components/Confetti.astro`, `src/components/SiteFooter.astro`
- **The footer:** the writing list, posts, projects list, project pages, contact page and wrong address page all use it. Only its line and the link under it change. "Thank you for reading" and the links to read next sit above it, on posts and projects. The homepage keeps its own footer.
- **Check:** the thread rings with motion on and hangs still without it. Confetti shows a few still leaves with reduced motion. The footer is the same on two test pages except for its line and link.

### Writing

**7. Build the writing list**
- **Goal:** the posts on one thread, with a bead for each minute.
- **Files:** `src/pages/posts/index.astro`, `src/components/PostThread.astro`
- **Check:** beads match each post's `readTime`, and a screen reader hears the minutes as words.

**8. Build the post page, standing still**
- **Goal:** the lamplit room, the reading layout and the code blocks.
- **Files:** `src/pages/posts/[id].astro`, `src/components/Room.astro`
- **Check:** read all three posts on a real iPhone, once with VoiceOver.

**9. Hang a lamp on every heading**
- **Goal:** lamps that light as you reach them, and the daylight cord. Every `##` gets one through `<Content components={{ h2: LampHeading }} />`.
- **Files:** `src/components/LampHeading.astro`, `src/pages/posts/[id].astro`. Move the `overflow-x` rule on `.post__body` to the code blocks, so it doesn't cut off the light.
- **Check:** posts with three and with nine headings both work, and the lamps start lit without JavaScript.

**10. Add the two tearing lamps**
- **Goal:** the toy that explains tearing, in that one post.
- **Files:** `src/components/TearingLamps.tsx`, `src/content/posts/react-18-tearing.mdx`
- **Check:** both buttons work from the keyboard, and the caption is read out when the lamps change.

### Projects

**11. Build the project page, standing still**
- **Goal:** the plant, the facts, the tools as a list and the story.
- **Files:** `src/pages/projects/[id].astro`, `src/components/ProjectPlant.astro`
- **Check:** try a finished project, one in progress and one with a single sentence.

**12. Grow the roots**
- **Goal:** one root for each tool in `stack`.
- **Files:** `src/components/Roots.astro`
- **Check:** 0, 1, 8 and 14 tools, on a phone and a desktop. Past eight, the desktop uses the single deep root that phones have.

**13. Build the projects list**
- **Goal:** one hanging plant per project, in flower once the project is finished.
- **How the plants are chosen:** by `status` and dates. Active has leaves, complete has a flower, one finished within two weeks gets a small plant, and archived ones stay off the list.
- **Files:** `src/pages/projects/index.astro`
- **Check:** it looks right with one project and with several. Each plant is one link, and the words say whether the project is finished.

### Contact and wrong addresses

**14. Build the letter**
- **Goal:** the contact page, with every state: empty, missing something, sending, sent and failed.
- **Files:** `src/pages/contact.astro`, `src/components/Letter.astro`
- **Carry over from step 3:** Send always shows, the page says how to email when the spam check fails or JavaScript is off, messages go to kitto@itskitto.dev, and the server still rejects anything without a passed check. Commit `5cfc685` on `fix-contact` has working code.
- **Check:** each error is read out with its field, and a failed send keeps what the visitor wrote. With the spam check blocked, Send is still there. A test message reaches kitto@itskitto.dev.

**15. Build the wrong address page**
- **Goal:** a page for addresses that don't exist, with the raven.
- **Files:** `src/pages/404.astro`. Cloudflare may need one setting in `wrangler.toml` to show it.
- **Check:** a made-up address shows this page and still reports "not found" to search engines.

### Homepage

**16. Build the homepage, standing still**
- **Goal:** every section in place, with real posts and projects.
- **Files:** `src/pages/index.astro`, `src/components/home/`
- **Check:** it reads well with no scripts at all, on a phone and a desktop.

**17. Add the growing sentences and the "And you?" lamps**
- **Goal:** the two parts that answer a visitor.
- **Files:** `src/components/home/GrowingText.astro`, `src/components/home/AndYou.astro`
- **Check:** a screen reader says when a sentence opens, and which lamp is lit.

**18. Add the frames, the bookshelf, the candle and the plants**
- **Goal:** the playful parts. Each book is its own piece, so it can open later.
- **Files:** `src/components/home/`
- **Check:** each one against its row in the motion table.

### Finish

**19. Take out what's left of the old site**
- **Goal:** no unused parts.
- **Files:** the sidebar, status bar and ticker, the category pages, `canvas-confetti`, Google Fonts, and the local cache in `.wrangler/state`.
- **Check:** every address that works today still opens.

**20. Go through the whole site once more**
- **Goal:** catch what single steps missed.
- **Files:** whatever needs fixing.
- **Check:** VoiceOver on iPhone and Mac, keyboard only, text at 200%, high contrast mode, reduced motion, and a slow phone connection.

**21. Go live**
- **Goal:** the new site at itskitto.dev. Merging publishes it straight away, so that press is Kitto's.
- **Files:** none.
- **Check:** open every page on the live site and send one message.
