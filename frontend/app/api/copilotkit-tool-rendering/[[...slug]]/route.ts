// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-rendering, "The backend tool definition"
// (app/api/copilotkit/[[...slug]]/route.ts), verbatim, registered with ADKJSAgent as in the quickstart route.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, FunctionTool, InMemorySessionService } from "@google/adk";
import { z } from "zod";

const getWeather = new FunctionTool({
  name: "get_weather",
  description: "Get the current weather for a location.",
  parameters: z.object({
    location: z.string().describe("The city or place to look up."),
  }),
  execute: ({ location }) => ({
    city: location,
    temperature: 22,
    humidity: 45,
    wind_speed: 12,
    conditions: "Sunny",
  }),
});

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: "Use get_weather for weather questions, then answer in one sentence.",
  tools: [getWeather],
});

const runtime = new CopilotRuntime({
  agents: {
    // CHANGED: registered as "default", the agent id the page's app/page.tsx uses
    default: new ADKJSAgent({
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
  basePath: "/api/copilotkit-tool-rendering", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
