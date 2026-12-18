// Doc: google-adk-js/shared-state. The quickstart route with the page's two route.ts snippets
// ("Write state from a tool", "Read the UI's state in the instruction") in place of its agent,
// registered with ADKJSAgent "as in the quickstart".
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { InMemorySessionService } from "@google/adk";
import { Agent, FunctionTool } from "@google/adk";
import { z } from "zod";

const setNotes = new FunctionTool({
  name: "set_notes",
  description: "Replace the notes shown in the app with the full updated list.",
  parameters: z.object({ notes: z.array(z.string()) }),
  execute: ({ notes }, context) => {
    context?.state.set("notes", notes);
    return { status: "success" };
  },
});

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: `You are a helpful assistant.
The user's preferences: {preferences?}
Follow them in every answer.
The current notes: {notes?}
When the user asks you to remember something, call set_notes with the full
updated list of notes.`,
  tools: [setNotes],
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
  basePath: "/api/copilotkit-shared-state", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
