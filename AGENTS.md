# AGENTS.md

## Repo state (verified)
- Planning-stage repo: only `plan.md` and `img/` assets are present. No app code, package manifests, lockfiles, CI, lint/test config, or git history were found.
- There are no build/test/lint commands yet. Do not invent them; when tooling is added, prefer `package.json` scripts / CI config over this file.

## Source of truth
- `plan.md` is the authoritative spec for product, content, SEO/GEO, and technical decisions. Follow it over assumptions.
- If future code/config conflicts with `plan.md`, trust executable config/scripts for how to run the project, but flag/content decisions that diverge from the spec.

## Planned implementation (from `plan.md`; not scaffolded yet)
- Stack: Astro + TypeScript, semantic HTML, modern CSS, minimal JS only when needed. Static generation (SSG) only; **no SSR, no Cloudflare SSR adapter, no backend, no database**. Do not add React/other client frameworks without concrete justification.
- Hosting target: static deploy on Cloudflare (Workers Static Assets or Pages, per simplest supported option at implementation time). Keep the site platform-independent/static.
- Planned structure (section 6.3): `src/components/`, `src/config/site.ts`, `src/data/` (accommodations/FAQ), `src/layouts/BaseLayout.astro`, `src/styles/`, `src/pages/index.astro` + `404.astro`, `public/`.

## Content/data rules (easy to get wrong)
- Business goal: institutional site for Pousada Recanto na Mata (Costa Dourada, Mucuri, Bahia) driving direct WhatsApp reservation inquiries.
- Centralize variable info in config/data files (`site.ts`, accommodations/FAQ data); do not duplicate contact/accommodation facts across components.
- WhatsApp is the primary CTA. Number must be real E.164 digits (`55DDNUMERO` format); never ship a fictitious number. Use `wa.me` links with encoded messages; context-specific messages (general/suítes/chalé/location).
- **Breakfast is exclusive to suíte guests.** Never present breakfast as available to chalé guests.
- Use only confirmed, verifiable facts. Do not invent prices, reviews/ratings, hours, payment/cancellation policy, coordinates, distances not confirmed, or amenities not listed in `plan.md`.
- Distance-to-beach claim (180m) must only be published after confirming whether it is walking distance or straight-line.
- Use real photos from `img/` only (`img/suites/`, `img/chale/`, and root `img/*.jpeg`). Do not present AI-generated/stock/other-property images as real property photos. Prefer optimized formats, descriptive filenames/alt text.

## Assets
- Images currently live under `img/` (not `public/`): `img/suites/` (suite photos), `img/chale/` (chalé photos), plus 3 top-level `.jpeg` files. Preserve originals; optimize/copy into the app structure during implementation as needed.
