// Quickstart route (app/api/copilotkit/[[...slug]]/route.ts) for https://docs.copilotkit.ai/google-adk-js/generative-ui/json-render.
// The page gives no agent, instruction or backend code (its Backend section shows only an example agent output).
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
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
  basePath: "/api/copilotkit-json-render", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
