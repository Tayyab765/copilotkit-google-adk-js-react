// ADDED: runtime for https://docs.copilotkit.ai/google-adk-js/generative-ui/json-render. The page says "Not available
// for ADK JS yet" and its Backend section only shows an example agent output ({ root, elements }). The quickstart
// route with an ADK agent whose instruction asks for that output.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";

// ADDED: the page gives no agent or instruction, only the shape of the expected output.
const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: `You draw dashboards. Answer every request with ONE JSON object and nothing else
(no prose, no code fence) of the shape { "root": "<id>", "elements": { "<id>": { "type", "props", "children" } } }.

Allowed types and props:
- MetricCard: { "label": string, "value": string, "trend": string | null }, children: ids of charts
- BarChart: { "title": string, "description": string | null, "data": [{ "label": string, "value": number }] }

Example:
{"root":"revenue-card","elements":{"revenue-card":{"type":"MetricCard","props":{"label":"Total revenue","value":"$184,302","trend":"+12%"},"children":["by-region"]},"by-region":{"type":"BarChart","props":{"title":"Revenue by region","description":null,"data":[{"label":"North America","value":112000},{"label":"EMEA","value":72302}]}}}}

Make up plausible sample data when the user gives none.`,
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
