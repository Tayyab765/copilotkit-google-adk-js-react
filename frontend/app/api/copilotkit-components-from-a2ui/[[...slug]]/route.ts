// Doc: generative-ui/components/from-a2ui, "Runtime, after", verbatim.
// The page never defines `agents`, and gives no ADK JS agent.
// ADDED: `agents` with the ADK JS agent (genui-components) under `default` (the provider names no agent),
// and the handler + exports (the page shows only the runtime).
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { harnessAgents as gc } from "../../../../harness/agents-components"; // ADDED: the quickstart ADK JS agent with step 2's system prompt

// ADDED: genui-components (harness/agents-components.ts): the quickstart's ADKJSAgent with the Components
// and surfaces step 2 system prompt.
const agents: Record<string, (typeof gc)[string]> = { default: gc["genui-components"] };
agents.my_agent = agents.default; // CHANGED: my_agent added: the harness root layout wraps every route in the quickstart provider (agent="my_agent"), which the nested provider inherits

// Nothing: a run that carries a catalog gets the render_ui tool and the guide.
// To force or limit it: generativeUI: true, or generativeUI: { agents: ["shop"] }.
const runtime = new CopilotRuntime({ agents });

// ADDED
const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-components-from-a2ui" }); // CHANGED: doc "/api/copilotkit"

export const GET = handler;
export const POST = handler;
