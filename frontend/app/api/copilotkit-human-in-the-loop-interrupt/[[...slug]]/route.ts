// Doc: google-adk-js/human-in-the-loop/useInterrupt (same steps on human-in-the-loop), step "Pause the
// run in your agent (useInterrupt)": the quickstart route with the step's scheduler agent in place of
// its agent, registered with ADKJSAgent as in the quickstart. The page's other route.ts snippet
// (file_manager, "Ask before a tool runs") also declares `const agent` under the same file title, so
// both cannot sit in one file: it has its own route, app/api/copilotkit-human-in-the-loop-confirm.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { InMemorySessionService } from "@google/adk";
import { Agent, requestInputTool } from "@google/adk";

const agent = new Agent({
  name: "scheduler",
  model: "gemini-3.8-flash",
  instruction: `You schedule meetings.
When the user asks to book a meeting without an exact time, call
adk_request_input once. Its message must name the meeting topic and ask the
user to pick a time. After the user answers, confirm the chosen_label. If the
answer says cancelled, say the meeting was not booked.`,
  tools: [requestInputTool],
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
  basePath: "/api/copilotkit-human-in-the-loop-interrupt", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
