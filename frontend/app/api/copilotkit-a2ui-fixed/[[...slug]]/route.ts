// Doc: generative-ui/a2ui/fixed-schema, step 6 "Turn off tool injection on the runtime",
// app/api/copilotkit/route.ts, verbatim (the runtime block).
// The page never defines `agent` and gives no ADK JS agent.
// ADDED: `agent` = an ADK JS agent with the page's `display_flight` tool (app/a2ui-fixed-schema/_agent/agent.ts),
// and the handler + exports (the page shows only the runtime).
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2"; // ADDED
import { ADKJSAgent } from "@ag-ui/adk-js"; // ADDED
import { InMemorySessionService } from "@google/adk"; // ADDED
import { flightAgent } from "../../../a2ui-fixed-schema/_agent/agent"; // ADDED

// ADDED
const agent = new ADKJSAgent({
  appName: "demo_app",
  agent: flightAgent,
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
