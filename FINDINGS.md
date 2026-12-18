# Findings: CopilotKit docs, Google ADK (JavaScript) + React

Open doc defects for https://docs.copilotkit.ai/google-adk-js (React / Next.js; the ADK JS agents run inside the Next.js Copilot Runtime through `@ag-ui/adk-js` `ADKJSAgent`), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/a2ui-renderer` 1.93.0, `@ag-ui/adk-js` 0.0.1, `@ag-ui/client` 1.0.5, `@google/adk` 2.7.0, `next` 16.5.3, `react` 19.3.1 · model `gemini-3.8-flash` as the docs write it · Node 24.21, npm 12 · Microsoft Windows 11 Home Single Language · docs snapshot in `doc-snapshot/` (2026-12-18).

First test of this framework: every page starts ✅ by the owner's decision and is filmed; pages the owner's clip review marks failing get their entry here.

## Dev blockers (seen with `npm run dev` and normal use of the page)

None logged yet.

## Minor notes

- With `cacheComponents` (the `create-next-app` default), `CopilotKitProvider` logs ``Next.js encountered the unstable value `require('node:crypto').randomUUID()` `` on every route; the dev "N Issues" badge is turned off (`devIndicators: false`, marked HARNESS).

## Build-only (`next build` / `tsc`)

None logged yet.
