// Doc: generative-ui/components, step 2 "Add the runtime and an agent" (React tab),
// app/api/copilotkit/[[...slug]]/route.ts; the Standard catalog page builds on that setup.
// The doc's agent is a BuiltInAgent over TanStack AI with OpenAI; the page gives no ADK JS agent.
// The doc's route is kept verbatim in app/generative-ui/components/_doc/route.ts.
// ADDED: the quickstart's ADK JS agent, verbatim, in the BuiltInAgent's place.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js"; // ADDED
import { Agent, InMemorySessionService } from "@google/adk"; // ADDED

// ADDED: the quickstart's agent.
const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: "Be helpful and fun!",
});

// ADDED: the quickstart's ADKJSAgent.
const adkAgent = new ADKJSAgent({
  appName: "demo_app",
  agent,
  sessionService: new InMemorySessionService(),
  userId: "demo_user",
});

const runtime = new CopilotRuntime({
  agents: { default: adkAgent, my_agent: adkAgent }, // CHANGED: the ADK JS agent; my_agent added: the harness root layout wraps every route in the quickstart provider (agent="my_agent"), which the nested provider inherits
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-components-standard-catalog" }); // CHANGED: doc "/api/copilotkit"

export const GET = handler;
export const POST = handler;
