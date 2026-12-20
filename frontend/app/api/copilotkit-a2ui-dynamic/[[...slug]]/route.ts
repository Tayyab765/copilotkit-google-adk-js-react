// The Dynamic Schema page ("Not available for ADK JS yet") shows no runtime and no ADK JS agent. It says
// "The catalog auto-enables A2UI and injects the `generate_a2ui` tool, so the runtime needs no `a2ui` block".
// So: the quickstart runtime with its ADK JS agent, verbatim. The page's "Agent setup" gives no instruction text.
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: "Be helpful and fun!",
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
