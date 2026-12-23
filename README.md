# Google ADK (JavaScript) + React: CopilotKit docs QA

QA harness for https://docs.copilotkit.ai/google-adk-js. Every reachable doc page has a route in a real Next.js app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md); each page's status is in [assignment.json](assignment.json). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
frontend/       Next.js app (3420), one route per doc page. The ADK JS agents run inside the Copilot Runtime
                (@ag-ui/adk-js): the quickstart's app/api/copilotkit/[[...slug]]/route.ts, and one
                app/api/copilotkit-<page-id>/ route per guide page (the quickstart route with that page's edits)
autorecorder/   clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts the app on the harness port (never 3000 / 8000)
```

## Run

1. Keys (names in `.env.example`): `frontend/.env.local` (`GOOGLE_API_KEY`, `OPENAI_API_KEY`), `frontend/.env` (`CPK_INTELLIGENCE_API_KEY`).
2. `cd frontend && npm install`, then `bash start-all.sh` and open http://localhost:3420.
3. Clips: `cd autorecorder && npm ci && npm run record -- <page-id>` (only ✅ pages). CI: `.github/workflows/daily.yml` (generated).
