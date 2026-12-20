// Doc: generative-ui/components/transports, "Tool transport", app/api/copilotkit/route.ts (the runtime block), verbatim.
// The page never defines `agent`; its setup (Components and surfaces, step 2) uses a BuiltInAgent over
// TanStack AI with OpenAI, and gives no ADK JS agent.
// ADDED: the ADK JS agent as `agent` (genui-components), and the handler + exports (the page shows only the runtime).
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { harnessAgents as gc } from "../../../../harness/agents-components"; // ADDED: the quickstart ADK JS agent with step 2's system prompt

// ADDED: `agent` = genui-components (harness/agents-components.ts): the quickstart's ADKJSAgent with the
// Components and surfaces step 2 system prompt.
const agent = gc["genui-components"];

const runtime = new CopilotRuntime({
  agents: { default: agent, my_agent: agent }, // CHANGED: my_agent added: the harness root layout wraps every route in the quickstart provider (agent="my_agent"), which the nested provider inherits
  generativeUI: true,
});

// ADDED: handler as in the Components page's route.
const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-components-transports" }); // CHANGED: doc "/api/copilotkit"

export const GET = handler;
export const POST = handler;
