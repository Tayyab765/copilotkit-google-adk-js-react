#!/usr/bin/env bash
# CHANGED: starts the Google ADK (JavaScript) + React harness on its port (never 3000/8000).
#   3420 Next.js app; the Copilot Runtime is app/api/copilotkit/[[...slug]]/route.ts and every
#   ADK JS agent runs inside it (@ag-ui/adk-js). The doc: "your Next.js app is the only server you start."
# Keys: frontend/.env.local (GOOGLE_API_KEY, OPENAI_API_KEY), frontend/.env (CPK_INTELLIGENCE_API_KEY).
cd "$(dirname "$0")"
mkdir -p logs
(cd frontend && npm run dev > ../logs/frontend-3420.log 2>&1) &
wait
