// Doc: generative-ui/components/from-a2ui, "Runtime, after" (the three lines above the handler), verbatim.
// The page never defines `agents`, and gives no ADK JS agent.
// ADDED: `agents` with the quickstart's ADK JS agent under `default` (the provider names no agent),
// and the handler + exports (the page shows only the runtime).
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js"; // ADDED
import { Agent, InMemorySessionService } from "@google/adk"; // ADDED

// ADDED
const agents: Record<string, ADKJSAgent> = {
  default: new ADKJSAgent({
    appName: "demo_app",
    agent: new Agent({
      name: "assistant",
      model: "gemini-3.8-flash",
      instruction: "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
    }),
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
};
agents.my_agent = agents.default; // CHANGED: my_agent added: the harness root layout wraps every route in the quickstart provider (agent="my_agent"), which the nested provider inherits


// Nothing: a run that carries a catalog gets the render_ui tool and the guide.
// To force or limit it: generativeUI: true, or generativeUI: { agents: ["shop"] }.
const runtime = new CopilotRuntime({ agents });

// ADDED
const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-components-from-a2ui" }); // CHANGED: doc "/api/copilotkit"

export const GET = handler;
export const POST = handler;
