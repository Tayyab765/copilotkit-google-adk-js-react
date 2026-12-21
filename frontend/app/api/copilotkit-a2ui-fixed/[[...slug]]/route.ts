// Doc: generative-ui/a2ui/fixed-schema, step 6 "Turn off tool injection on the runtime",
// app/api/copilotkit/route.ts, verbatim (the runtime block).
// The page never defines `agent` and gives no ADK JS agent or `display_flight` tool.
// ADDED: `agent` = the quickstart's ADK JS agent with a dummy `display_flight` (FINDINGS.md #25), and the handler + exports (the page shows only the runtime).
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2"; // ADDED
import { ADKJSAgent } from "@ag-ui/adk-js"; // ADDED
import { Agent, InMemorySessionService } from "@google/adk"; // ADDED
import { displayFlight } from "./display-flight"; // ADDED: dummy tool

// ADDED: the quickstart's agent and ADKJSAgent.
const agent = new ADKJSAgent({
  appName: "demo_app",
  agent: new Agent({
    name: "assistant",
    model: "gemini-3.8-flash",
    instruction: "Be helpful and fun! When asked about a flight, call display_flight once, then reply in one short sentence.", // ADDED: tool instruction
    tools: [displayFlight], // ADDED
  }),
  sessionService: new InMemorySessionService(),
  userId: "demo_user",
});

const runtime = new CopilotRuntime({
  agents: { "a2ui-fixed-schema": agent },
  a2ui: { injectA2UITool: false, agents: ["a2ui-fixed-schema"] },
});

// ADDED
const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-a2ui-fixed" }); // CHANGED: doc "/api/copilotkit"

export const GET = handler;
export const POST = handler;
