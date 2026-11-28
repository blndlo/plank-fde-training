# AGENTS.md

Guide for anyone, human or AI agent, changing this repository. Read it before
your first change; every change must follow the conventions below.

## What this is

**WorkBot**, an enterprise workflow platform built across Plank's AI FDE Course.
It is one repository for the whole course: each day adds to the same app, and
there are no per-day folders. Commits are what the course's verification reads,
so keep them small and their messages honest about what changed.

Stack: Next.js (App Router, Turbopack), React, TypeScript (strict), Tailwind CSS v4,
shadcn/ui (Base UI primitives, lucide icons), ESLint, Prettier, GitHub Actions.

## Commands

| Command                        | What it does                                                     |
| ------------------------------ | ---------------------------------------------------------------- |
| `npm install`                  | Install dependencies (`npm ci` in CI).                           |
| `npm run dev`                  | Start the dev server at http://localhost:3000.                   |
| `npm run build`                | Production build.                                                |
| `npm start`                    | Serve the production build.                                      |
| `npm run lint`                 | ESLint.                                                          |
| `npm run format`               | Format every file with Prettier.                                 |
| `npm run format:check`         | Fail if any file is not Prettier-formatted.                      |
| `npm run typecheck`            | Generate Next.js route types, then `tsc --noEmit`.               |
| **`npm run check`**            | Lint, format check, typecheck and build. **Run before pushing.** |
| `npx shadcn@latest add <name>` | Add a shadcn/ui component to `src/components/ui/`.               |

CI (`.github/workflows/check.yml`) runs `npm run check` on every push to `main`
and on every pull request. A change is not done until it passes.

## Where files go

```
src/
  app/              Routes only: page.tsx, layout.tsx, loading.tsx, error.tsx,
                    route.ts, and files private to one route. One folder per URL segment.
  components/
    ui/             shadcn/ui primitives. Generated: add them with the shadcn CLI,
                    change them only to restyle.
    <feature>/      App components, grouped by feature (e.g. components/workflows/).
  lib/              Non-UI code: utilities, data access, server actions, clients.
    env.ts          The only module that reads process.env.
    utils.ts        cn() class-name helper.
  hooks/            Client-side React hooks (use-*.ts).
public/             Static files served from /.
.github/workflows/  CI.
```

- Import across folders with the `@/` alias (`@/components/ui/button`), not long `../../` paths.
- File names are kebab-case (`workflow-list.tsx`); component names are PascalCase.
- The course moves to a config-first monorepo in Week 6. Keep app code inside
  `src/` and shared logic in `src/lib/` so that move stays mechanical.

## Conventions every change must follow

### 1. Server Components by default

A Server Component renders on the server and sends no JavaScript to the browser.
Every component in `src/app/` and `src/components/` is a Server Component unless
its file starts with `"use client"`.

- Fetch data, read secrets and call the database directly in Server Components
  (they can be `async`). Never ship that code to the client.
- Add `"use client"` only when a component needs state or effects (`useState`,
  `useEffect`), event handlers (`onClick`, `onChange`), browser APIs (`window`,
  `localStorage`), or a client-only library.
- Push `"use client"` down to the smallest leaf that needs it: keep the page and
  layout on the server and pass data down as props. Server Components may render
  Client Components, and may pass them as `children` to a Client Component.
- Props passed from a Server to a Client Component must be serializable (no
  functions, class instances or Dates; server actions are the exception).
- Mutations go through server actions (`"use server"`) or route handlers, not
  client-side fetches to third-party APIs with secrets.

### 2. One module reads `process.env`

`src/lib/env.ts` is the only place that reads `process.env`. Everything else does:

```ts
import { env } from "@/lib/env";
```

- Add new variables there, with `required()` for ones the app cannot run without,
  so a missing value fails loudly in one place.
- Only `NEXT_PUBLIC_*` variables reach the browser. Never put secrets in them.
- Secrets live in `.env.local` (ignored by git), never in code or commits. If a
  variable needs documenting, add it with a placeholder to `.env.example`.
- ESLint enforces this rule (`no-restricted-properties`); do not disable it.

### 3. Quality bar

- `npm run check` passes locally before you push; CI must be green.
- TypeScript stays strict: no `any`, no `@ts-ignore` without a comment saying why.
- Style with Tailwind classes and the shadcn theme tokens in `globals.css`
  (`bg-background`, `text-muted-foreground`, ...), not hard-coded colours or new CSS files.
  Merge classes with `cn()` from `@/lib/utils`.
- Formatting is Prettier's job; do not hand-format or fight it.
- One logical change per commit, with a message that says what it does.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
