# PermitPath

A permit and inspection navigation app for small builders and restaurants.

Small builders and restaurant owners typically have to juggle a dozen-plus
permits, plan reviews, and inspections across different agencies (building,
health, fire, zoning, utilities) — often without a clear map of what's
required or in what order. PermitPath turns that into a guided, trackable
checklist.

## What it does

1. **Onboarding** — pick your track (Restaurant / Food Business or Small
   Builder / Contractor) and project subtype (e.g. new build-out vs. moving
   into an existing space, or renovation vs. new construction).
2. **Checklist** — get a phase-by-phase roadmap of the licenses, permits,
   plan reviews, and inspections typically required, each with:
   - the agency that handles it
   - a plain-language description and typical required documents
   - dependency hints (e.g. "usually comes after: Building permit")
   - a status you can update: Not started → In progress → Submitted/Scheduled
     → Approved/Passed
   - a free-text notes field (confirmation numbers, contacts, dates)
3. **Progress tracking** — an overall and per-phase progress bar, persisted
   in the browser (`localStorage`) so your progress survives a refresh.
4. **Custom requirements** — add local/jurisdiction-specific items that
   aren't in the default checklist (e.g. a county-specific sign-off).

Requirements, names, and the exact order vary by city, county, and state.
The checklist is a planning aid, not legal advice — always confirm the
authoritative list with your local building and health departments.

## Tech stack

React + TypeScript + Vite, styled with Tailwind CSS. No backend — all state
lives in the browser via `localStorage`.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build for production
npm run preview   # preview the production build
```

## Project structure

```
src/
  data/tracks.ts        # the permit/inspection checklist content for each track
  lib/projectLogic.ts   # filtering, dependency, and progress-calculation helpers
  hooks/useLocalStorage.ts
  components/            # Onboarding, Dashboard, checklist cards, etc.
  types.ts               # shared types
```
