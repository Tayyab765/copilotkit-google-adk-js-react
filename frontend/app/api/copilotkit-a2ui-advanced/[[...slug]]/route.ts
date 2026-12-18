// Doc: generative-ui/a2ui, "Enable on the runtime without a catalog", app/api/copilotkit/[[...slug]]/route.ts,
// verbatim (the runtime block). The Advanced page's provider passes only `loadingComponent` (no catalog), so A2UI is enabled on the runtime, as the A2UI page says to when there is no catalog.
// The page never defines `myAgent` and gives no ADK JS agent (its only backend code is the CopilotKit Python SDK).
// ADDED: `myAgent` = the quickstart's ADK JS agent, and the handler + exports (the page shows only the runtime).
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotRuntimeHandler } from "@copilotkit/runtime/v2"; // ADDED
import { ADKJSAgent } from "@ag-ui/adk-js"; // ADDED
import { Agent, InMemorySessionService } from "@google/adk"; // ADDED

// ADDED: ADK JS agent (quickstart pattern).
const myAgent = new ADKJSAgent({
  appName: "demo_app",
  agent: new Agent({
    name: "assistant",
    model: "gemini-3.8-flash",
    instruction: "Be helpful and fun!",
  }),
  sessionService: new InMemorySessionService(),
  userId: "demo_user",
});

const runtime = new CopilotRuntime({
  agents: { default: myAgent, my_agent: myAgent }, // CHANGED: my_agent added: the harness root layout wraps every route in the quickstart provider (agent="my_agent"), which the nested provider inherits
  a2ui: { injectA2UITool: true },
  runner: new InMemoryAgentRunner(),
});

// ADDED
const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-a2ui-advanced" }); // CHANGED: doc "/api/copilotkit"

export const GET = handler;
export const POST = handler;
