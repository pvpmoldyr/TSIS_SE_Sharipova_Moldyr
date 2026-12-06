# AGENTS.md — Maintainer Guide

Personal website of Moldyr Sharipova. Static HTML/CSS/JS, no frameworks, no
build step, no backend. Agents and human maintainers must work within the
scope below.

## Scope

- Six pages only: `index.html`, `education.html`, `projects.html`,
  `activities.html`, `plans.html`, `contact.html`.
- One shared stylesheet (`css/style.css`) and one shared script (`js/main.js`).
- All visible text lives in `lang/kk.json`, `lang/ru.json`, `lang/en.json`,
  bound to elements via `data-i18n` attributes (FR-10). The hard-coded English
  text in the HTML is only the no-JS / fallback rendering.
- The language module: reads `localStorage` key `lang` on load, else the
  browser language (kk/ru/en), else `en`; fetches `lang/<code>.json`; falls
  back to `lang/en.json` on failure (FR-03, FR-11).
- Visual theme: original dark fantasy "hero's journey" mood — background
  `#1a0e0b`, ember `#c8501e`, gold `#e8b85c`, text `#f3e6d3`; CSS hexagon
  pattern, glowing borders, ember particles, fade-in on scroll, glowing
  timeline on Education. Decoration only; section titles stay literal.

## Commands

- Run locally: `python3 -m http.server 8080` from the project root, then open
  `http://localhost:8080`. (A server is required because `lang/*.json` is
  fetched at runtime.)
- Deploy: upload all files to the `htdocs` folder on InfinityFree, keeping the
  folder structure.
- There is no build, test or install step. Do not add one.

## Conventions

- Mobile-first CSS, 8px spacing scale, CSS variables for all colors/fonts.
- Vanilla JavaScript only: no frameworks, no libraries, no `eval`, no
  `innerHTML` with dynamic data (use `textContent`).
- External links: `target="_blank"` with `rel="noopener noreferrer"`.
- Only public links (currently only `https://github.com/pvpmoldyr`).
- Every page: skip link, semantic landmarks (`header`, `nav`, `main`,
  `footer`), `aria-current="page"` on the active nav link, `aria-pressed` on
  the active language button, translated `<title>` and meta description,
  `<html lang>` kept in sync with the chosen language.
- Body text at least 16px, contrast at least 4.5:1, respect
  `prefers-reduced-motion`.
- Store only the language code in `localStorage`. No cookies, no analytics,
  no third-party scripts (Google Fonts is the only external resource).
- `assets/` is for images; currently the hero portrait is a CSS placeholder
  div, not an image.

## Acceptance criteria (summary)

- AC-01 Six pages exist with identical navigation on each (FR-01).
- AC-02 KK/RU/EN switcher on every page; all visible text translates (FR-02).
- AC-03 Language persists in `localStorage`; first visit uses browser
  language kk/ru/en, else `en` (FR-03).
- AC-04 Home shows name, intro, links to the other five sections (FR-04).
- AC-05 Education shows KBTU / Information Systems / 3rd year, school with
  Altyn Belgi, one year of UNIDEM in parallel with grade 11; no grades, no
  student ID (FR-05).
- AC-06 Three project cards, each with title, description, technologies,
  role, Each project card shows the owner's own role, a Team or Individual badge and the GitHub profile link (FR-06)
- AC-07 Activities shows the three hobbies, 1st place in football among KBTU
  women's teams, school olympiads (law, English), RIPE NCC Internet
  Measurement Day (FR-07).
- AC-08 Plans page is visibly labelled as plans; cybersecurity depth and
  possibly system administrator (FR-08).
- AC-09 Contact shows only the GitHub link (new tab,
  `rel="noopener noreferrer"`) and a privacy statement; no phone, address,
  email or form (FR-09).
- AC-10 All visible text is in `lang/*.json` via `data-i18n` (FR-10).
- AC-11 Missing key or file falls back to English; never blank, never a raw
  key (FR-11).
- AC-12 Unverified content must be confirmed before release; none remains in the published pages (FR-12)
- AC-13 Subjects section lists all listed subjects with short descriptions,
  no grades; current courses and Cisco NetAcad courses included (FR-13).
- AC-14 Each page has meaningful `<title>` and meta description in all three
  languages (FR-14).
- AC-15 Only public links; no secrets in the repo (FR-15).
- AC-16 No horizontal scroll from 320 to 1920 px (NFR-01).
- AC-17 Any page reachable within 2 clicks; active page and language marked
  (NFR-02).
- AC-18 Accessibility: landmarks, skip link, alt/aria labels, visible focus,
  keyboard use, 4.5:1 contrast, 16px body, reduced motion (NFR-03).
- AC-19 Privacy: only the language code in `localStorage`; no cookies,
  analytics or third-party scripts (NFR-04).

## Forbidden content

- C-01 No real grades, student ID numbers, dates, awards, numbers or links
  beyond those stated in the requirements; unverified items stay as
  `[TO BE CONFIRMED]`.
- C-02 No phone number, postal address, email or contact form anywhere.
- C-03 No cookies, analytics, tracking, secrets or private links; no
  third-party scripts beyond Google Fonts.
- C-04 No copying of any existing game or website (theme is original mood
  only) and no use of frameworks, CSS frameworks, animation libraries or
  build steps.
