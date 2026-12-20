// Doc: generative-ui/components/transports, "Tool transport" (app/api/copilotkit/route.ts), verbatim. Kept here
// (a private folder, not served): the page never defines `agent`, and `generativeUI: true` only forces the
// default (a run that carries a catalog gets the render_ui tool). The page runs on the single Components and
// surfaces runtime, the quickstart's app/api/copilotkit, with agent genui-components (harness/agents-components.ts).
const runtime = new CopilotRuntime({
  agents: { default: agent },
  generativeUI: true,
});
export {}; // HARNESS: makes this unserved fragment its own module
