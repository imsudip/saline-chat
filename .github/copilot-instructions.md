## Quick context — what this repo is

- Next.js (App Router) AI Chatbot template using the AI SDK and Vercel-first integrations.
- Key runtime pieces: Next.js App Router (server components + client components), Next Auth for auth, Drizzle ORM + drizzle-kit for Postgres migrations, Playwright for end-to-end tests, Ultracite (Biome) for lint/format.
- Useful entry points:
  - `app/` — top-level App Router routes and layouts (see `app/layout.tsx`, `app/(chat)/page.tsx`).
  - `components/` and `components/elements/` — UI primitives and higher-level composed components.
  - `lib/` — business logic, DB helpers and AI providers (`lib/db/migrate.ts`, `lib/ai/*`).
  - `middleware.ts` — request gating (guest redirects, test ping endpoint).

## Build / dev / test commands (use these exactly)

- Install:

  pnpm install

- Run development server (hot-reload):

  pnpm dev

- Run DB migrations (uses `.env.local` / `POSTGRES_URL`):

  pnpm db:migrate
  (internally runs `lib/db/migrate.ts` which reads `.env.local`)

- Build for production (runs migrations then Next build):

  pnpm build

- Lint / format (Ultracite / Biome):

  pnpm lint        # runs `npx ultracite@latest check`
  pnpm format      # runs `npx ultracite@latest fix`

- Run Playwright E2E tests (PowerShell):

  $env:PLAYWRIGHT='True'; pnpm exec playwright test

  Note: package.json contains a unix-style `export PLAYWRIGHT=True && pnpm exec playwright test` — on Windows use the PowerShell form above.

## Architecture notes agents need to know

- App Router + Server Actions: server-side logic frequently lives as `"use server"` actions under `app/(chat)/actions.ts` (see example) and expect to run in Next's server environment. Don’t move server-only code into client components.

- Client vs Server boundaries: check for the `"use client"` directive in a file before adding hooks (useState/useEffect) or bundling browser-only libs. Many UI components under `components/` are client components; top-level layout and data fetching may be server components.

- Authentication & middleware: `middleware.ts` uses `next-auth/jwt` to gate routes and exposes a `/ping` endpoint used by Playwright tests. Keep auth secret logic in server-only code; see `AUTH_SECRET` usage.

- DB and migrations: Drizzle ORM is used. The migration script is at `lib/db/migrate.ts` and migrations live under `lib/db/migrations`. Use `pnpm db:migrate` or drizzle-kit scripts for generating/pushing migrations.

- AI model wiring: The project uses the AI SDK and an internal provider layer under `lib/ai/*` (prompts, provider factory). When implementing new prompts or providers, follow patterns found in `lib/ai/prompts` and `app/(chat)/actions.ts` for title generation and model selection.

- Storage / integrations: Vercel Blob + Neon Postgres are the recommended defaults configured by the template — treat environment variables (`AI_GATEWAY_API_KEY`, `POSTGRES_URL`, `AUTH_SECRET`) as required for non-Vercel deployments.

## Coding & contribution constraints

- Formatting & lint: Ultracite (Biome) rules are strict — run `pnpm format` before opening PRs. The repo includes a `.cursor/rules/ultracite.mdc` file with many enforced rules (a11y, TS/React best-practices). Use the repo rules as the source of truth.

- Accessibility: The Ultracite rules enumerate many a11y constraints (e.g., always include `type` on `<button>`, `title` on SVGs/iframes, no `aria-hidden` on focusable elements). When modifying UI, reference `.cursor/rules/ultracite.mdc`.

- Tests: Playwright E2E tests depend on the dev server behaving like production for auth flows. Don’t remove `/ping` handling in `middleware.ts` or you’ll break test startup.

## Useful code examples (copy/paste-safe snippets from repo)

- Server action example (do similar for server-only logic):

  // app/(chat)/actions.ts
  "use server";
  export async function generateTitleFromUserMessage({ message }) {
    const { text: title } = await generateText({ model: myProvider.languageModel("title-model"), system: titlePrompt, prompt: getTextFromMessage(message) });
    return title;
  }

- DB migration runner (read before changing migrations):

  // lib/db/migrate.ts reads .env.local and runs drizzle migrator against POSTGRES_URL

## Patterns & conventions to follow

- Files under `components/` are organized by feature; prefer adding small reusable components under `components/elements/` for message/response primitives.
- Use `lib/` for cross-cutting logic (AI prompts, DB queries, provider wrappers). Keep UI code in `components/` and routing/SSR in `app/`.
- Prefer server actions ("use server") for any code that accesses system env, database, or provider keys.
- Always run `pnpm lint` and `pnpm format` locally; CI expects Ultracite-style checks.

## Where to look next when stuck

- Authentication: `app/(auth)/*` and `middleware.ts`
- AI wiring: `lib/ai/*` and `app/(chat)/actions.ts`
- Migrations: `lib/db/migrate.ts` and `lib/db/migrations/`
- Lint rules: `.cursor/rules/ultracite.mdc`

---

If any section is unclear or you want more examples (component-level or provider wiring), tell me which area and I’ll expand with concrete code edits or tests.
