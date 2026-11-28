/**
 * The only module in the app that reads `process.env`.
 *
 * Everything else imports `env` from "@/lib/env". ESLint fails any other
 * file that touches `process.env`, so `npm run check` and CI enforce this.
 *
 * To add a variable:
 *   1. Add it to `.env.local` (never committed) and to the deployment's settings.
 *   2. Add it below, using `required()` if the app cannot run without it.
 *   3. Browser-visible values must be named `NEXT_PUBLIC_*` and read with the
 *      full literal name (`process.env.NEXT_PUBLIC_FOO`) so Next.js can inline them.
 *      Never put secrets in a `NEXT_PUBLIC_*` variable.
 */

export function required(name: string, value: string | undefined): string {
  if (value === undefined || value === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
} as const;
