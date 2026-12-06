# Moldyr Sharipova — Personal Website

A static, multi-page personal website with a dark fantasy "hero's journey" visual
theme (decoration only — section titles stay literal). Three languages:
Kazakh (KK), Russian (RU), English (EN).

## What it is

- Six pages: Home, Education, Projects, Activities, Plans, Contact.
- Same navigation and language switcher (KK / RU / EN) on every page.
- All visible text comes from `lang/kk.json`, `lang/ru.json`, `lang/en.json`
  and is applied to elements with `data-i18n` attributes.
- The chosen language is remembered in `localStorage` (only the language code
  is stored — no cookies, no analytics, no third-party scripts).
- First visit uses the browser language when it is kk/ru/en, otherwise English.
- If a translation key or a language file is missing, the site falls back to
  English; it never shows a blank value or a raw key.
- Each page has a translated `<title>` and meta description.
- Dark fantasy styling: CSS hexagon background, glowing card borders, ember
  particles, fade-in on scroll, glowing vertical timeline on the Education
  page. `prefers-reduced-motion` disables the animations.
- Unverified content was marked as a placeholder during development; none remains in the published pages

## Structure

```
index.html          Home
education.html      Education (timeline, subjects, current courses, Cisco)
projects.html       Projects (three team quest cards)
activities.html     Activities (hobbies, achievements, events)
plans.html          Plans (labelled as plans)
contact.html        Contact (GitHub link + privacy statement)
css/style.css       Single shared stylesheet (CSS variables, mobile-first)
js/main.js          Single shared script (language module, particles, fade-in)
lang/kk.json        Kazakh texts
lang/ru.json        Russian texts
lang/en.json        English texts (also the fallback)
assets/             Images (currently none — the hero portrait is a CSS div)
README.md           This file
AGENTS.md           Scope, conventions and acceptance criteria for maintainers
```

## How to run locally

Any static file server works, for example:

```
python3 -m http.server 8080
```

Then open http://localhost:8080. A server is needed because translations are
fetched from `lang/*.json` — opening `index.html` directly via `file://` may
block the fetch in some browsers.

## How to deploy to InfinityFree (htdocs)

1. Log in to the InfinityFree control panel and open the file manager
   (or connect with FTP).
2. Upload **all** files and folders from this project — `index.html`,
   `education.html`, `projects.html`, `activities.html`, `plans.html`,
   `contact.html`, the `css/`, `js/`, `lang/` folders (and `assets/` if you
   add images) — into the `htdocs` folder of your account.
3. Keep the folder structure exactly as it is; the pages reference
   `css/style.css`, `js/main.js` and `lang/<code>.json` with relative paths.
4. Open your domain in a browser and check that the language switcher works.

No build step, no database, no server-side code is required.

## How to add a language

1. Copy `lang/en.json` to `lang/<code>.json` (for example `lang/tr.json`)
   and translate the values. Keep every key; keep the `meta.*` keys too
   (they provide each page's `<title>` and meta description).
2. In **every** HTML page, add one button to the language switcher block:

   ```html
   <button class="lang-switch__btn" type="button" data-lang="tr" aria-pressed="false">TR</button>
   ```

3. In `js/main.js`, add the code to the `SUPPORTED` list at the top.
4. Check that the new language renders correctly (special characters) and
   that switching to it updates the page without a reload.

If a translation key is missing in the new file, the site automatically falls
back to English for that line, so partial translations are safe.
