// Doc: https://docs.copilotkit.ai/google-adk-js/frontend-tools ("Tell the model when to call it",
// app/api/copilotkit/[[...slug]]/route.ts): the page's `new Agent({...})`, verbatim, in this page's own
// copy of the quickstart runtime (the rest of the file is the quickstart's).
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { InMemorySessionService } from "@google/adk";
import { Agent } from "@google/adk";

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction:
    "You are a helpful assistant. When the user asks to change the " +
    "background, call change_background with a CSS background value.",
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
  basePath: "/api/copilotkit-frontend-tools", // CHANGED: this page's own runtime path
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
