// Doc: generative-ui/components/transports, "Tool transport", app/api/copilotkit/route.ts:
//   const runtime = new CopilotRuntime({ agents: { default: agent, my_agent: agent }, // CHANGED: my_agent added: the harness root layout wraps every route in the quickstart provider (agent="my_agent"), which the nested provider inherits generativeUI: true });
// verbatim. The page never defines `agent`; its setup (Components and surfaces, step 2) uses a
// BuiltInAgent over TanStack AI with OpenAI, and gives no ADK JS agent.
// ADDED: the quickstart's ADK JS agent as `agent`, and the handler + exports (the page shows only the runtime).
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js"; // ADDED
import { Agent, InMemorySessionService } from "@google/adk"; // ADDED

// ADDED: ADK JS agent (quickstart pattern), with the Components page's system prompt.
const agent = new ADKJSAgent({
  appName: "demo_app",
  agent: new Agent({
    name: "assistant",
    model: "gemini-3.8-flash",
    instruction: "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
  }),
  sessionService: new InMemorySessionService(),
  userId: "demo_user",
});

const runtime = new CopilotRuntime({
  agents: { default: agent, my_agent: agent }, // CHANGED: my_agent added: the harness root layout wraps every route in the quickstart provider (agent="my_agent"), which the nested provider inherits
  generativeUI: true,
});

// ADDED: handler as in the Components page's route.
const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-components-transports" }); // CHANGED: doc "/api/copilotkit"

export const GET = handler;
export const POST = handler;
