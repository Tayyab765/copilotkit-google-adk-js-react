#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# The ADK JS agents run inside the Next.js runtime, so every key goes to the frontend:
#   frontend/.env.local  GOOGLE_API_KEY (the docs' gemini-3.8-flash, quickstart "Configure your environment"),
#                        OPENAI_API_KEY (only pages whose own code uses OpenAI)
#   frontend/.env        CPK_INTELLIGENCE_API_KEY (quickstart runtime's CopilotKitIntelligence; Threads pages)
set -eu
[ -n "${GOOGLE_API_KEY:-}" ] || echo "::warning::secret GOOGLE_API_KEY is not set; the servers start, but every ADK agent call fails"
[ -n "${CPK_INTELLIGENCE_API_KEY:-}" ] || echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; the Intelligence runtime and Threads pages fail"
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; pages that use OpenAI themselves fail"
printf 'GOOGLE_API_KEY=%s\n' "${GOOGLE_API_KEY:-}" > frontend/.env.local
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" >> frontend/.env.local
printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "${CPK_INTELLIGENCE_API_KEY:-}" > frontend/.env
