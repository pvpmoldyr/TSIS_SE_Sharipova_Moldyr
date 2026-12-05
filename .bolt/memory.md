# Project memory

## Product intent & audience

- Personal static website for Moldyr Sharipova — 3rd-year KBTU student (SITE faculty, Information Systems major).
- Audience: recruiters, acquaintances, visitors wanting her bio, projects, and contact.
- Strict content integrity: no invented facts, dates, awards, numbers, or links; unverified content shown as "[TO BE CONFIRMED]" (e.g. project roles, hero image is a placeholder div, not a real photo).
- Content base: education (KBTU, Altyn Belgi school, UNIDENT/UNIDEM ENT prep), 3 team projects (medical booking site, OO-designed university management system, online store — current), hobbies/achievements (reading, open-world games, amateur sport, 1st place KBTU women's football, school olympiads in law/English, RIPE NCC event), career plans (cybersecurity, possibly sysadmin — labelled as plans), contact = GitHub link only (https://github.com/pvpmoldyr) + privacy note.
- Deployment target: shared hosting (InfinityFree htdocs) — must work by direct file upload, no build step.
- Docs deliverables: README.md (structure, local run, deploy, add-a-language) and AGENTS.md (scope, commands, conventions, AC-01–AC-19, forbidden content C-01–C04).

## Brand personality & voice

- Original dark fantasy "hero's journey" mood as decoration only — never copied from any existing game/website; section titles stay clear and literal.
- Tone: personal, warm, factual; plans framed as aspirations; translations in natural Kazakh, Russian, English (unsure lines flagged "[CHECK TRANSLATION]").

## Visual design & UX direction

- Palette: background #1a0e0b, ember orange #c8501e, gold headings #e8b85c, warm text #f3e6d3; contrast ≥ 4.5:1.
- Signatures: CSS hexagon pattern, glowing card borders, hover glow, subtle CSS/JS ember particles, fade-in on scroll (all disabled under prefers-reduced-motion); pure CSS shapes/gradients; max two font families via Google Fonts with full Cyrillic + Kazakh (ә ғ қ ң ө ү ұ һ і) support.
- Page metaphors: Education = vertical glowing timeline; Projects = "quest" cards with Team badge; Activities = "hero stats".
- Mobile-first, no horizontal scroll 320–1920px; ≤2 clicks to any page; active page marked aria-current="page", active language marked; body ≥16px; skip link, semantic landmarks, alt text, visible focus, keyboard-only usable.
- JS conventions: no eval, no innerHTML with untrusted data (use textContent), external links rel="noopener noreferrer", GitHub link opens new tab.

## Decisions, constraints & rationale

- Tech stack: plain HTML/CSS/vanilla JS only — no frameworks, no build, no backend, no CSS/animation libs; no unused code or dependencies.
- Files: six pages (index, education, projects, activities, plans, contact) with shared nav; css/style.css (CSS variables), js/main.js, lang/{kk,ru,en}.json, /assets for images.
- All visible text lives in lang/*.json via data-i18n attributes; only English fallback may be hard-coded. Missing key/file → fall back to English, never blank or raw key.
- Language module: localStorage "lang" → else browser language (if kk/ru/en) → else en; switcher updates page without reload, saves choice, syncs <title>, meta description, and <html lang> per language. Only the language code stored — no cookies, analytics, or third-party scripts (Google Fonts only).
- Performance: each page <1 MB, no large images.
- Security: only public links, no secrets, no forms.
- Previously removed leftover Vite starter files; built from scratch per spec.
- Validated: all 116 translation keys used in HTML exist in all three JSONs; key sets match across languages; 3 language buttons per page; every page has charset, viewport, skip link, nav, per-language title/meta.

## Open questions & assumptions

- Project roles are unresolved ("[TO BE CONFIRMED]" for all three); project links besides GitHub profile not provided — only the GitHub profile URL is used.
- Hero image remains a placeholder div; real photo pending.
- Education page has a visually-hidden utility class in CSS used there specifically.
- Some Kazakh/Russian lines may still carry "[CHECK TRANSLATION]" flags pending review.