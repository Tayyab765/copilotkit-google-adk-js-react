# Findings: CopilotKit docs, Google ADK (JavaScript) + React

Open doc defects for https://docs.copilotkit.ai/google-adk-js (React / Next.js; the ADK JS agents run inside the Next.js Copilot Runtime through `@ag-ui/adk-js` `ADKJSAgent`), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/a2ui-renderer` 1.93.0, `@ag-ui/adk-js` 0.0.1, `@ag-ui/client` 1.0.5, `@google/adk` 2.7.0, `next` 16.5.3, `react` 19.3.1 · model `gemini-3.8-flash` as the docs write it · Node 24.21, npm 12 · Microsoft Windows 11 Home Single Language · docs snapshot in `doc-snapshot/` (2026-12-18, equal to the live docs on 2026-12-20).

Statuses from probes on 2026-12-20, with only each page's own code, its prose and QA-RULES §2 wiring in the harness (doc gaps are not filled, except the marked dummy code on A2UI Fixed Schema, #25, and WebMCP, #16). Pages whose doc code does not compile keep it verbatim in their route's `_doc/` folder, because in `next dev` one compile error breaks every route. #10, #11, #14, #15, #18 and Sub-agents were retested on 2026-12-29 with CopilotKit 1.93.2 and `@ag-ui/client` 1.0.8: the 2026-12-20 probe had stopped before those runs ended. #14, #16, #18 and Sub-agents also pass with `@ag-ui/client` 1.0.9 (2026-12-29).

## Dev blockers (seen with `npm run dev` and normal use of the page)

- **#2** Headless UI: every sample (minimal example, MessageList, per-role dispatch, tool-call composition, bubble chrome) is empty ("Not available for ADK JS yet"); there is no code to build. **Result:** the route renders nothing.
- **#3** Reasoning Messages: the default and fully custom samples are empty ("Not available for ADK JS yet") and no step says how to make an ADK JS agent emit reasoning. **Result:** with the quickstart agent no reasoning card appears, so the header / content / render-prop slots never render.
- **#4** Voice: "create a CopilotRuntime with a transcriptionService", but the service code, the API route and the page are empty ("Not available for ADK JS yet"). **Result:** `/info` reports `audioFileTranscriptionEnabled: false`, no mic button.
- **#5** Reasoning: the `page.tsx` and `reasoning-block.tsx` tabs are empty ("Not available for ADK JS yet"); the published imports name `./reasoning-block`. **Error:** `Module not found: Can't resolve './reasoning-block'` (the route is kept in `_doc/`; in `next dev` this error breaks every route).
- **#6** Headless Threads: the `server.ts` snippet calls `verifyAppSession(request)`, never defined or imported. **Error:** `ReferenceError: verifyAppSession is not defined` in `identifyUser` on every request (threads 500, run 500).
- **#7** Components as Tools: "Pass the schema and your component to useComponent:" has no code and the `BarChart` component is never shown ("Not available for ADK JS yet"). **Result:** only `change_background` works; no chart can render. Bar chart note: the page's own check, "ask the agent for a bar chart of quarterly sales", gets a text table with bars typed as `█` characters, not a chart component (2 of 2 runs, 2026-12-21).
- **#8** JSON Render: "Copy catalog.ts and registry.tsx", never shown; `parseSpec` undefined; no agent or instruction for ADK JS ("Not available for ADK JS yet"). **Error:** `Module not found: Can't resolve './registry'` (kept in `_doc/`).
- **#9** Hashbrown: only a 3-line renderer excerpt; `HashBrownDashboard`, `HashBrownRenderMessage` and the UI kit are never shown; no agent ("Not available for ADK JS yet"). **Error:** the excerpt does not compile (top-level `return`, `content` / `kit` undefined; kept in `_doc/`).
- **#10** MCP Apps: the only complete runtime example uses `BuiltInAgent` with an OpenAI model (wrong framework); no ADK JS agent is shown, and the "Add your MCP server to `mcpApps.servers`" step is empty ("Not available for ADK JS yet"). **Result:** the published `BuiltInAgent` example itself works: the Excalidraw widget renders (2 of 2 runs, 2026-12-29).
- **#11** Open Generative UI: "Enable it in the runtime" and "Drop <CopilotChat />" are empty ("Not available for ADK JS yet"); the shape of the `openGenerativeUI` value must be guessed. **Result:** nothing to follow as published; with the harness's guess, `{ agents: ["my_agent"] }` (`ADDED:`), the generated card renders (2 of 2 runs, 2026-12-29).
- **#12** Render agent state in your app: no ADK JS backend writes agent state and the page never shows where `toggleItem` is called. **Result:** the agent cannot add a task; the try-it flow cannot be followed.
- **#13** State Streaming: no code at all ("Not available for ADK JS yet") and no ADK JS mechanism for streaming state is named. **Result:** `agent.state.document` is never written; nothing streams.
- **#15** Governed Actions: the only agent code is a Python LangGraph tool; no ADK JS agent is shown that puts the action in the interrupt or runs it after approval. **Result:** the `useInterrupt` pattern cannot be built. The `useHumanInTheLoop` pattern renders its card and Approve / Reject both resume the run (1 run each, 2026-12-29), but there is no email tool: after Approve the agent says the email was sent when nothing was.
- **#19** Generative UI components: the only agent is `BuiltInAgent` (wrong framework); with the quickstart ADK JS agent, also given step 2's system prompt, the model never renders a surface (`render_ui` called, "no renderer is registered", or plain text). Same on Surfaces, Catalogs, Standard catalog, State and actions, Theming, Transports, Markdown mode and Adopt from A2UI. Retested 2026-12-29 with the fixed recorder (waits for the real end of the run): still no surface on any of the nine pages (2 of 2 runs each).
- **#23** A2UI: the recommended `myCatalog` setup has no code; the operation helpers are Python only. **Error:** `A2UI render error: Cannot read properties of undefined (reading 'map')` on every run. Same on A2UI Styling and A2UI Advanced.
- **#24** A2UI Dynamic Schema: every step is empty ("Not available for ADK JS yet"): no definitions, renderers, catalog, provider or agent. **Error:** `ReferenceError: catalog is not defined` (route 500).
- **#25** A2UI Fixed Schema: catalog, definitions, renderers and the agent's `display_flight` tool are not shown ("Not available for ADK JS yet"). **Error:** `Module not found: Can't resolve './a2ui/catalog'`. The route still holds the harness's dummy versions of all four, not from the doc (`ADDED:`, in `a2ui/` and `display-flight.ts`), so the flight card that renders there is not a pass. ❌ by the owner's decision, 2026-12-29.

## Minor notes

- **#1** With `cacheComponents` (the `create-next-app` default), `CopilotKitProvider` logs ``Next.js encountered the unstable value `require('node:crypto').randomUUID()` `` on every route; the dev "N Issues" badge is turned off (`devIndicators: false`, marked HARNESS).
- **#14** useInterrupt: the "Multiple interrupts" and "Preprocess with handler" snippets use `AskCard`, `ApproveCard`, `RequestAccessCard` and `lookupUserDepartment`, never defined. The page's ADK JS steps work: the time picker and the tool approval both render and resume the run (2 of 2 runs each, 2026-12-29).
- **#16** WebMCP: `searchOrders` is called in both the `useFrontendTool` and the `CopilotKitCore` snippets and never defined; as published the tool call throws `ReferenceError: searchOrders is not defined`. The harness adds a dummy (`webmcp/search-orders.ts`, `ADDED:`); with it the agent answers from the tool and the browser lists `searchOrders` as a WebMCP tool (2 of 2 runs, 2026-12-29).
- **#18** Slots: the welcome-screen, assistant-message and disclaimer samples are empty ("Not available for ADK JS yet"). The published Tailwind and custom-component snippets work (2 of 2 runs each, 2026-12-29).
- **#20** Surfaces: `FeaturedProducts` uses `Product` and `ProductRow`, never defined (`ReferenceError: ProductRow is not defined`, route 500); the harness adds them (`ADDED:`). The page then loads; its surface fails as in #19.
- **#21** State and actions: `Cart` and the `cart` passed to `CartState` / `CartActions` are never defined (route 500); `shopUI` is shown in two conflicting blocks. The harness adds a `Cart` type and a small cart (`ADDED:`); the page then loads and fails as in #19.
- **#22** Adopt from A2UI: the "After" catalog references `Airport` and `Arrow` renderers that are never shown (`ReferenceError: Airport is not defined`, route 500); the harness adds both (`ADDED:`). The page then loads and fails as in #19.
- **#26** CopilotChat: "Code example" is empty ("Not available for ADK JS yet"); the `useAgenticChatSuggestions` hook it names is never shown.
- **#27** CopilotSidebar: "Configuring the sidebar" is empty ("Not available for ADK JS yet"); `<MainContent />` and `<Suggestions />` are never shown.
- **#28** CopilotPopup: the example it describes (open by default, `labels` placeholder) is not shown ("Not available for ADK JS yet"); `<MainContent />` / `<Suggestions />` never shown.
- **#29** Open, close, and feedback: the feedback snippet calls `analytics.track`, never defined (`ReferenceError: analytics is not defined` on a thumbs click).
- **#30** Programmatic Control: `AgentTrigger` is shown but not where to mount it; the "resolve an interrupt from a button" sample is empty ("Not available for ADK JS yet").
- **#31** CSS: the page's own demo code (scoped `theme.css`, its import, the overrides, the user-bubble block) is empty ("Not available for ADK JS yet").
- **#32** Frontend Tools: the demo page fragments are empty ("Not available for ADK JS yet").
- **#33** State Rendering: no page is shown that mounts `NotesPanel` next to a chat.
- **#34** Shared State: the "Writing agent state" snippet is a fragment (`agent` and `newLanguage` undefined, no component).
- **#35** Headless Interrupts: "Subscribe to the interrupt yourself" calls `useHeadlessInterrupt`, which the page never shows.

## Build-only (`next build` / `tsc`)

None logged yet.
