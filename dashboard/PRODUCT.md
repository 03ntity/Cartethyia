# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Operators:** developers who self-host the gateway and run AI coding clients
  (OpenCode, Droid, Cline, Claude Code, Codex, any OpenAI- or Anthropic-compatible
  client). They connect several provider accounts once, create API keys, and
  point every client at one endpoint. They reach the public landing page first,
  then live in the console.
- **Share recipients:** people an operator hands a `/share/:token` link to. They
  are not operators. Their job on that page: get (or read) a personal API key,
  copy the base URL, see the quota and allowed models, optionally test a model.

## Product Purpose

One self-hosted gateway in front of many AI providers. A client sends a request
in the format it already speaks; the gateway picks a usable account, translates
the request when needed, and returns the response in the client's format. It
owns routing, provider health, retries, model capabilities, usage, quotas, and
optional proxy pools. Success: an operator stops juggling provider keys per
client, and a failing account never takes the workflow down.

## Positioning

The client protocol belongs to the connection, not the route: once a request is
normalized, the same routing, admission, retry, accounting and telemetry rules
apply across `/v1/chat/completions`, `/v1/responses`, `/v1/messages`,
`/v1/completions`, `/v1/models`, `/v1/search`. Health states are honest and
separate (healthy, cooldown, cooling, exhausted, disabled). Every hop is
inspectable (client request, provider request, provider response, client
response). Self-hosted, GPLv3, the operator owns keys, routes and data.

## Operating Context

Runs locally, in Docker, or as a standalone binary (Bun, TypeScript, Elysia,
PostgreSQL, optional Redis). Operators work from terminals and coding agents;
the dashboard is a companion to that terminal life. Share recipients usually
arrive from a chat message on a phone or laptop.

## Capabilities and Constraints

- Dashboard is one Vite/React app with three entries dispatched by pathname:
  landing (`/`), console (`/console`), share (`/share/:token`).
- Share and console resolve the same `console-theme` preference (light, dark,
  system); share defaults to dark.
- CSP: `connect-src` same-origin; images from external hosts only where already
  admitted (GitHub badge). Fonts are currently loaded from Google Fonts.
- Social meta for crawlers is injected server-side by
  `src/console/dashboard-assets.ts` between sentinel comments.
- Internal identifiers (env vars `CARTETHYIA_*`, localStorage keys, IndexedDB
  name, error origin `cartethyia`, probe User-Agent) keep the old name so
  existing installs keep their data. Only user-visible branding changes.
- Out of scope for the 2026-12 rebrand: console UI redesign.

## Brand Commitments

- **Name: Varinx** (chosen by the user on 2026-12-17). Replaces "Cartethyia" in
  every user-visible surface: landing, share, document titles, social meta,
  console auth titles and brand mark, README.
- **No game character art.** The previous identity used Wuthering Waves
  character art and a chibi mascot; the user chose an original identity
  instead. None of that art may return in the new brand.
- The GitHub repository URL (`github.com/risunCode/Cartethyia`) is a real link
  and stays as is until the owner renames the repository.

## Evidence on Hand

- Provider and client logos: `dashboard/public/providers/*` (real brand marks of
  supported providers and clients).
- Repository link (`components/patterns/github-repo.tsx`). The shields.io
  star/fork badge was removed in the rebrand: for `risunCode/Cartethyia` it
  rendered "repo not found".
- Supported routes table and feature list in the root `README.md`.
- No testimonials, customer logos, benchmarks, or pricing exist. Do not invent
  them. Provider counts: the incumbent meta claims "40 provider adapters"; do not
  publish a different number without checking the registry.

## Product Principles

1. One endpoint, any client: the client never has to learn the gateway.
2. Honest state over reassuring state: show what is healthy, cooling, or
   exhausted exactly as it is.
3. Every hop inspectable: the operator can see what was sent and received.
4. The operator owns everything: self-hosted, keys and data stay local.

## Accessibility & Inclusion

No product-specific standard was set. Keep WCAG AA contrast, keyboard
operation, visible focus, and reduced-motion support that the current dashboard
already provides.
