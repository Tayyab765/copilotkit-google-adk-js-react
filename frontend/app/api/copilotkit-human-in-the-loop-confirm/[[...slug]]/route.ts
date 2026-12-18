// Doc: google-adk-js/human-in-the-loop/useInterrupt (same steps on human-in-the-loop), step "Ask
// before a tool runs": the quickstart route with the step's file_manager agent in place of its agent,
// registered with ADKJSAgent as in the quickstart.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { InMemorySessionService } from "@google/adk";
import { Agent, FunctionTool } from "@google/adk";
import { z } from "zod";

const deleteFile = new FunctionTool({
  name: "delete_file",
  description: "Delete a file from the workspace.",
  parameters: z.object({ path: z.string() }),
  requireConfirmation: true,
  execute: ({ path }) => ({ deleted: path }),
});

const agent = new Agent({
  name: "file_manager",
  model: "gemini-3.8-flash",
  instruction:
    "You manage files. Use delete_file when the user asks to delete one. " +
    "If the call is rejected, tell the user the file was kept.",
  tools: [deleteFile],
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
  basePath: "/api/copilotkit-human-in-the-loop-confirm", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
