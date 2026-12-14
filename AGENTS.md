# Repository guidance for Codex

## Project

- Personal family outing picker: **Where we going, Isaac?**
- Repository: `p-shen/where-we-going-isaac`.
- Live site: https://p-shen.github.io/where-we-going-isaac/
- Standalone static Astro app. Work in this repository, not the former Next Motion AI website. No backend, accounts, or live Google Doc syncing.
- Audience: two parents planning outings with a baby/toddler roughly 6 months–2 years old, starting from Irvine, California.
- The site is public but retains `noindex, nofollow`. This is a search-indexing preference, not access control. Do not add private family information.

## Files and local workflow

- `src/pages/index.astro`: complete page, styles, controls and client interaction.
- `src/data/adventures.json`: saved outing collection.
- `src/lib/adventure-picker.mjs`: selection and non-repeat logic.
- `public/img/isaac-logo-96.png`: existing illustrated Isaac logo, reused from IsaacVideoEditor.
- `docs/outing-source-audit.md`: research provenance and corrections. Historical sections describe older behavior; current code and guidance below take precedence.
- `tests/adventure-picker.test.mjs`: pool behavior, collection validation and built-page checks.
- Run npm commands at this repository root. Use Node 24 (matching CI), `npm ci`, then `npm start`.
- Run `npm run typecheck` for Astro/TypeScript changes. Run `npm test` for app or data changes; it builds and runs tests. Use `npm run preview` to inspect production output.
- Keep the lockfile synchronized with dependency changes. Prefer existing Astro, CSS and browser APIs over new dependencies.

## Product and visual decisions

- Keep the exact title **Where we going, Isaac?**, with the small Isaac logo beside it. Keep the title on one line where practical on phones without overflow.
- Independent visual identity: warm cream, forest green, terracotta; simple, friendly and family-safe. No profanity, marketing copy or corporate navigation.
- Keep copy short. Avoid duplicate headings, explanatory slogans and unnecessary controls.
- Two choices only: **Half day** and **Full day**, with a sliding selection pill. Respect reduced-motion preferences.
- A result shows category, duration label, destination name, a prominent city line with a location-pin icon, short description, toddler notes and preparation notes.
- **Open in Maps** is the primary action and opens Google Maps. **Another idea** is the secondary action beside it. Keep both centered and easy to tap.
- Maintain the collapsed **Good to know** note for practical limitations.
- Check changed UI at phone and desktop widths, keyboard focus, long destination/city names and reduced motion. Preserve readable contrast and accessible radio controls.

## Outing data and research

- Each entry has `id`, `name`, `city`, `category`, `description`, `toddler`, `prep`, `map`, `url`, and boolean `halfDay`.
- Use unique, stable IDs and genuinely distinct destinations. Do not pad the list with duplicate stops at the same venue. Combined outings should be practical and clearly named.
- Write all content in English. Store the explicit city/locality in `city`; do not infer it from the venue name. Irvine Regional Park is in **Orange**; San Diego Zoo Safari Park is in **Escondido**; River Street Marketplace is in **San Juan Capistrano**.
- `map` is an unambiguous venue/address/city search query. `url` should point to the official venue, municipality or authoritative operator/partner source.
- Verify new places and material claims against current official sources; add supporting links and caveats to the source audit. Distinguish verified amenities from editorial toddler-fit advice.
- Do not promise live opening hours, ticket availability, exact drive times, universally safe activities or year-round seasonal attractions. Flag reservation needs, access restrictions, stairs, closures and seasonal features when relevant.
- Prefer public-access locations with a useful baby/toddler experience. For older-child equipment or height-limited rides, explain the limitation rather than imply suitability.
- Preserve useful coastal water/access notes. Baby Beach is a harbor beach, not a pool.

## Duration and randomization

- Pools are **exclusive**: Half day selects `halfDay: true`; Full day selects `halfDay: false`. Full day must not draw from the entire collection.
- Duration reflects the overall outing from Irvine, including travel and breaks, not merely distance or the venue's opening hours. South OC outings can be half days.
- Keep selection without replacement until the eligible pool is exhausted. Handle empty and singleton pools and switching modes.
- Baseline at migration: 113 outings, 93 half-day and 20 full-day. These counts may grow; do not hard-code them into UI behavior.
- User-confirmed full-day choices include Aquarium of the Pacific, Kidspace, Huntington Gardens, LA Zoo, and Travel Town plus a Griffith Park picnic. San Diego Zoo, Safari Park and LEGOLAND are full-day trips.
- For genuinely ambiguous new classifications, present a short recommendation and let the user choose. Do routine research independently.

## Publishing and scope

- `.github/workflows/deploy.yml` tests, builds and deploys on every push to `main`. **Pushing to main publishes the site.** Publish when explicitly requested or authorized for the current change; otherwise prepare locally or use a branch.
- GitHub Pages uses `site: https://p-shen.github.io` and `base: /where-we-going-isaac/`. Use `import.meta.env.BASE_URL` for public assets; avoid domain-root `/img/...` links that break under the repository path.
- Do not copy the old site's CNAME, company navigation, analytics or deployment configuration.
- After publishing, check workflow success and the live page/assets. Never claim it is live from a push alone.
- The old Next Motion URL has a redirect. The user does not want further work on the old site; leave it alone unless explicitly asked.
- Preserve unrelated local work. Never deploy the former company's whole-site checkout as part of this project.
