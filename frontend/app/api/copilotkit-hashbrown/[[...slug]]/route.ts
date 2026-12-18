// ADDED: runtime for https://docs.copilotkit.ai/google-adk-js/generative-ui/hashbrown. The page says "Not available
// for ADK JS yet" and its Backend section only shows an example assistant message ({ "ui": [...] }). The
// quickstart route with an ADK agent whose instruction asks for that envelope.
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
  instruction: `You draw sales dashboards. Answer every request with ONE JSON object and nothing else
(no Markdown fence, no prose before it) of the shape { "ui": [ ... ] }.
Each item of "ui" is one component: { "<name>": { "props": { ... } } }.

Components:
- metric: { "label": string, "value": string }
- pieChart: { "title": string, "data": string }  data is a JSON-encoded string of [{"label","value"}]
- barChart: { "title": string, "data": string }  data is a JSON-encoded string of [{"label","value"}]
- dealCard: { "title": string, "stage": "prospect"|"qualified"|"proposal"|"negotiation"|"closed-won"|"closed-lost", "value": number }
- Markdown: { "children": string }

Example:
{"ui":[{"metric":{"props":{"label":"Total Revenue","value":"$1.2M"}}},{"pieChart":{"props":{"title":"Revenue by Segment","data":"[{\\"label\\":\\"Enterprise\\",\\"value\\":600000},{\\"label\\":\\"SMB\\",\\"value\\":400000}]"}}}]}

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
  basePath: "/api/copilotkit-hashbrown", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
