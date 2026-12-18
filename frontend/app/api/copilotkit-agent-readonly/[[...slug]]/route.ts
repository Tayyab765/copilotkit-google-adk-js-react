// Doc: google-adk-js/shared-state/agent-readonly. The quickstart route with the page's route.ts
// snippet ("Read CopilotKit context before each model call") in place of its agent, registered with
// ADKJSAgent "as in the quickstart".
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { InMemorySessionService } from "@google/adk";
import { AG_UI_CONTEXT_KEY } from "@ag-ui/adk-js";
import { Agent, type ReadonlyContext } from "@google/adk";

type ContextEntry = { description: string; value: string };

function instruction(context: ReadonlyContext) {
  const entries = context.state.get<ContextEntry[]>(AG_UI_CONTEXT_KEY) ?? [];
  const lines = entries.map((entry) => `${entry.description}: ${entry.value}`);
  return [
    "Help the user using the following read-only application context.",
    ...lines,
  ].join("\n");
}

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction,
});

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new ADKJSAgent({
      appName: "demo_app",
      agent,
      sessionService: new InMemorySessionService(),
      // ADK keeps sessions per user. Resolve the id from your own auth.
      userId: "demo_user",
    }),
  },
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Demo only: the browser sends no x-user-id header, so all visitors share
  // one "anonymous" history. Before you deploy, return the verified session user.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-agent-readonly", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
