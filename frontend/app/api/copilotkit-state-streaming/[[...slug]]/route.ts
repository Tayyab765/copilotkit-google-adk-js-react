// ADDED (whole file): google-adk-js/shared-state/streaming shows "Not available for ADK JS yet" and
// no code at all. Its backend section lists LangChain Python / LangChain TS / direct SDK / LlamaIndex
// and Pydantic AI mechanisms, none for ADK JS. This is the quickstart route with the smallest agent
// that exercises the page's example: a write_document tool whose `document` argument is copied into
// the `document` state key. ADK JS has no per-token mapping, so the state arrives when the tool runs
// (one snapshot), not token by token.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, FunctionTool, InMemorySessionService } from "@google/adk"; // ADDED: + FunctionTool
import { z } from "zod"; // ADDED

const writeDocument = new FunctionTool({ // ADDED
  name: "write_document", // ADDED: the page's `write_document.document`
  description: "Write the full document the user asked for.", // ADDED
  parameters: z.object({ document: z.string() }), // ADDED
  execute: ({ document }, context) => { // ADDED
    context?.state.set("document", document); // ADDED
    return { status: "success" }; // ADDED
  }, // ADDED
}); // ADDED

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: // ADDED
    "When the user asks you to write something, call write_document with the full text, " + // ADDED
    "then reply with one short sentence.", // ADDED
  tools: [writeDocument], // ADDED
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
  basePath: "/api/copilotkit-state-streaming", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
