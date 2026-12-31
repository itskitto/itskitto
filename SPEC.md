# Spec: a new homepage for itskitto.dev

What we are building and what done looks like. Where the work stands is in `STATE.md`.

## What it is

A new homepage for owners of small local businesses who think they're losing leads. It opens on "A customer calls. Then what?" and shows five ravens on a wire passing a gold ring along. The ring is one lead, going from the first call to the paid job. A visitor picks the place where they lose people, the ring drops into the form below, and they write to me.

The rest of the site stays where it is.

![The homepage on a computer](docs/design/homepage-desktop.png)

Pictures of the whole page: [on a computer](docs/design/homepage-desktop-full.png) and [on a phone](docs/design/homepage-phone-full.png).

## What done looks like

- The homepage matches the approved design on phones and computers.
- A message sent from the form reaches hello@itskitto.dev, and replying to it goes to the person who wrote.
- If the Cloudflare check fails or doesn't load, the Send button stays, and the page says how to email me instead.
- With JavaScript off, a visitor can read all five steps and find the email address.
- With reduced motion on, nothing slides or falls, and every step still works.
- Everything works with a keyboard alone, and focus is always visible.
- Nothing runs off the side from 320 to 1920 pixels wide, or at 200% zoom.
- Every page that works today still opens at the same address.
- Links shared in a message or on social media show a title, a description and a picture.
- The raven photos are credited on the page.

## The page, top to bottom

1. **The wire:** headline, introduction, five ravens, the step text, "We lose them here" and "Pass it on".
2. **Where do you lose them?** The form: what's going wrong, what the business does, an email address.
3. **How I find it:** four road signs.
4. **You'll know what I know:** how I keep clients informed, with an example update that says it's made up.
5. **You could carry on without me:** the handbook a client keeps.
6. **Why call a software engineer?**
7. **Not sure where you lose them?** A last raven and a button back up to the form.
8. **Footer:** profiles, resume and photo credits.

## What stays the same

- **Stack:** Astro 6, Cloudflare Workers, Resend for email and Turnstile for spam. The site already does what this page needs, so nothing gets swapped, and no upgrades ride along with the redesign.
- **Pages:** posts, projects and contact keep their addresses, content and current look.
- **README:** untouched. It's also my GitHub profile page.

## What changes underneath

- The homepage gets its own layout and styles. The current layout puts a sidebar, a status bar and Google Fonts on every page, and the new homepage uses none of them.
- The homepage is Astro, CSS and one small script. No React and no new packages.
- `src/pages/api/contact.ts` learns to accept the new form. Today it turns away a message without a name, and the new form doesn't ask for one.
- The typeface, Overpass, is served from the site itself.

## Steps

One step per session. Each ends with something to look at, then stops. Steps 3 to 11 happen on one branch, `new-homepage`, with a commit for each. The live site doesn't change until step 12.

### 1. Turn on an address for each branch

- **Goal:** open work in progress on a real phone before it goes live.
- **Why first:** Cloudflare already builds every branch, but the addresses for those builds are switched off.
- **Files:** none. In Cloudflare: the `itskitto` Worker, Settings, Domains & Routes, Version URLs, Enable. Then add that address to the Turnstile widget's list of sites.
- **Check:** a test branch gets an address, and today's site opens there.
- **Good to know:** anyone with the address can open it, and its form sends real email.

### 2. Keep the Send button on today's contact page

- **Goal:** nobody loses a message because the Cloudflare check failed.
- **Why now:** the button stays hidden until the check passes, so a visitor whose check fails has nothing to press. This affects the live site today.
- **Files:** `src/pages/contact.astro`
- **Check:** block the check in the browser. The button is still there, and pressing it explains how to email instead.
- **Ships by itself,** in its own pull request.

### 3. Lay the base

- **Goal:** an empty homepage with the right colors, type and spacing.
- **Why now:** every later step uses these.
- **Files:** `src/layouts/HomeLayout.astro`, `src/styles/home/`, `src/assets/home/overpass.woff2`, `src/pages/index.astro`
- **Check:** the page shows the header and headline, and the other pages look exactly as before.

### 4. Put the ravens on the wire, standing still

- **Goal:** the whole first screen, with all five steps readable without JavaScript.
- **Why now:** the words have to work before anything moves.
- **Files:** `src/components/home/Wire.astro`, `src/assets/home/`
- **Check:** compare with the pictures at 390 and 1440 pixels wide, then turn JavaScript off.

### 5. Make the ring move

- **Goal:** "Pass it on" slides the ring to the next raven and changes the text.
- **Why now:** the form's drop in step 7 starts from it.
- **Files:** `src/scripts/wire.ts`, `src/components/home/Wire.astro`
- **Check:** press quickly, use only the keyboard, and turn on reduced motion. The buttons never move.

### 6. Make the form send

- **Goal:** a message arrives in my inbox.
- **Why now:** this is what the page is for, so it comes before the extras.
- **Files:** `src/components/home/TellForm.astro`, `src/scripts/tell-form.ts`, `src/pages/api/contact.ts`
- **Check:** send a real message and reply to it. Try it empty, with a bad email address and with the Cloudflare check blocked. Today's contact page still sends.

### 7. Drop the ring into the form

- **Goal:** "We lose them here" drops the ring and fills in the first field.
- **Why now:** it joins the two parts that already work.
- **Files:** `src/scripts/wire.ts`, `src/components/home/TellForm.astro`
- **Check:** words a visitor has already typed are never replaced. On a phone, the keyboard stays closed until they tap a field.

### 8. Add the sections below the form

- **Goal:** the rest of the page.
- **Files:** `src/components/home/`, `src/pages/index.astro`
- **Check:** compare with the full pictures, and read it out loud once.

### 9. Connect the old pages

- **Goal:** posts and projects can still be found.
- **Why now:** today's homepage lists them and the new one doesn't, so nothing on it would lead there.
- **Files:** `src/pages/index.astro`, `src/pages/404.astro`
- **Check:** open every address from the current site. A wrong address shows a page with a way home.

### 10. Search and link previews

- **Goal:** the page looks right in search results and shared links.
- **Files:** `astro.config.ts` (the site's address), `src/layouts/HomeLayout.astro`, `public/`
- **Check:** the title, description, main address and picture are in the page, and a shared link shows them.

### 11. Test all of it

- **Goal:** find what breaks before a visitor does.
- **Check:** a real iPhone in Safari with the keyboard open, a slow connection, a screen reader, 200% zoom, long text in every field, and widths from 320 to 1920.

### 12. Go live

- **Before:** every item under "Before it goes live" is settled.
- **How:** merge `new-homepage` into `main`. Cloudflare builds and publishes it by itself.
- **Check:** send one real message from the live page.
- **If something is wrong:** in Cloudflare, open the Worker's Deployments, pick the version before and choose Rollback. Then revert the merge on GitHub, so the next build doesn't bring the problem back.

## Before it goes live

Mine to decide or confirm.

- [ ] Every promise on the page: I reply to everyone who writes, explain a change before I make it, test again after each fix, and leave a handbook.
- [ ] Every line about my experience, so the homepage, resume and profile tell the same story.
- [ ] How posts and projects are reached. Suggested: one "Writing and projects" link in the footer.
- [ ] Whether the contact page stays. Suggested: keep it for anyone who isn't a client.
- [ ] The day it goes live.

## Not part of this

- Bringing posts, projects and contact into the new look.
- The README and the resume.
- Upgrading Astro or adding a CMS.

## Photo credits

Raven photos, cut out and turned black and white, all [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/): "tuluduo" by [Qaqqaqtunaaq](https://www.flickr.com/people/macinuk/), "I am Watching You" by [Alan Levine](https://www.flickr.com/people/cogdog/), "Raven of Tower of London - 3" by [gadgetdude](https://www.flickr.com/people/gadgetdude/) and "raven" by [Johanna Abzug](https://www.flickr.com/people/capricious/). Colors: Ocean Breeze, from Coolors.
