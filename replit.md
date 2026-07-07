# Pack Your Bags — CRPS Compendium

A CRPS resource website: Whitley's 15-year CRPS story, the treatment pathway in Vicenza, Italy, and a compendium (plain-language research library, voices, toolkits, crisis resources).

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/pack-your-bags run dev` — run the frontend (Vite)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Optional env: `ADMIN_PASSWORD` — required for the /admin moderation queue (admin API returns 401 "not configured" if unset)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5; Frontend: React + Vite + wouter + TanStack Query
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec in `lib/api-spec/openapi.yaml`)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract (source of truth); Orval generates hooks/schemas
- `lib/db/src/schema/` — Drizzle schema: signups, whispers, contributions
- `artifacts/api-server/src/routes/` — signups.ts, whispers.ts, contributions.ts, admin.ts
- `artifacts/pack-your-bags/src/pages/` — all frontend pages (story/, library/, get-help/, etc.)
- `artifacts/pack-your-bags/src/index.css` — theme tokens (palette, fonts)

## Architecture decisions

- Admin auth is a single `x-admin-password` header checked against `ADMIN_PASSWORD` env var (no user accounts)
- Whispers and contributions go into a moderation queue (status pending) and only approved items are public
- Dates are serialized with `.toISOString()` in routes before Zod response parsing
- Wouter `<Route>` for Voices uses children syntax (not `component` prop) to pass the `tab` prop

## Product

- Home, Start Here, Whitley's Story (+ Treatment Log, The Chart), Plain Language Library (CRPS 101, PNES 101, Research), Whispers wall (moderated), Voices, Get Help (Italy Pathway, Crisis), Atlas, Toolkits, Book & Veneto email capture, Contribute, Admin moderation queue, legal pages

## Content doctrine (must follow)

- REAL OR HONEST-EMPTY: never invent quotes, patients, stats, or names. Use explicit "[ PASTE ... ]" markers or honest empty states instead
- AIFA approval is FEBRUARY 2015 (the Varenna trial was published 2013 — never write 2013 as the approval year); there is NO FDA-approved CRPS treatment
- Only confirmed-safe names: Diego Gonzalez, Petar. Never invent doctor/nurse/patient names
- GoFundMe link appears on Start Here + footer only
- Micah's voice: hyphens only, NO em dashes, no puffery
- Caveat font is reserved for Whitley's own words
- Palette: paper #FAF7F2, navy #1B2A4A, burnt orange #C4622D (only accent), plum #241C26; Fraunces/Inter/Caveat

## User preferences

- Skip e2e testing on first build; present artifact + suggest deploy at the end

## Gotchas

- Query hook options require `queryKey` (e.g. `getGetModerationQueueQueryKey()`); mutations take `{ data }`; admin hooks take `request: { headers }`
- The Chart page uses only the real seeded sample values (Jun 15 / Jul 1 / Jul 7 2026) - do not extrapolate outcomes

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- Source docs: `attached_assets/REPLIT-BUILD-PROMPT_1783461652263.md`, `attached_assets/website-starter/ANSWER-KEY.md`, manuscript in `attached_assets/`
