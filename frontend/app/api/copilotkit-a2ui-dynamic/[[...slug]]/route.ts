// ADDED: the Dynamic Schema page ("Not available for ADK JS yet") shows no runtime and no ADK JS agent.
// It says "The catalog auto-enables A2UI and injects the `generate_a2ui` tool, so the runtime needs no
// `a2ui` block", and (Agent setup) "Tell the model in its instructions when to call `generate_a2ui`".
// So: the quickstart runtime shape with no `a2ui` block, and the quickstart's ADK JS agent with that instruction.
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  // ADDED: per the page's "Agent setup" text (it gives no code).
  instruction:
    "Be helpful and fun! For any answer that needs a dashboard, a card layout, or a chart, call generate_a2ui.",
});

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new ADKJSAgent({
      appName: "demo_app",
      agent,
      sessionService: new InMemorySessionService(),
      userId: "demo_user",
    }),
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-a2ui-dynamic", // CHANGED: own route
});

export const GET = handler;
export const POST = handler;
