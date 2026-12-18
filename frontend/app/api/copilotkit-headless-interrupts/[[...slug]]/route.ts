// Doc: google-adk-js/human-in-the-loop/headless. The page's complete route, verbatim; only basePath changed.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService, requestInputTool } from "@google/adk";

const scheduler = new Agent({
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
    "interrupt-headless": new ADKJSAgent({
      appName: "scheduler_app",
      agent: scheduler,
      sessionService: new InMemorySessionService(),
      userId: "demo_user",
    }),
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-headless-interrupts", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
