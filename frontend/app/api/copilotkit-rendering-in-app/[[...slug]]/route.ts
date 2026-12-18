// Doc: google-adk-js/shared-state/rendering-in-app. The page shows only the frontend (Canvas, page);
// it gives no agent and no runtime. This is the quickstart route with an ADDED agent that can read
// and write the canvas state (title, items), in the way the Shared State page shows for ADK JS
// (a FunctionTool writing context.state, `{key?}` in the instruction).
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, FunctionTool, InMemorySessionService } from "@google/adk"; // CHANGED: + FunctionTool
import { z } from "zod"; // ADDED

// ADDED: the page's "Try it" asks the agent to add a task, but no step gives ADK JS a way to write
// agent.state.items. Stand-in tool, same pattern as set_notes on the Shared State page.
const setItems = new FunctionTool({ // ADDED
  name: "set_items", // ADDED
  description: "Replace the canvas task list with the full updated list.", // ADDED
  parameters: z.object({ // ADDED
    items: z.array(z.object({ id: z.string(), label: z.string(), done: z.boolean() })), // ADDED
  }), // ADDED
  execute: ({ items }, context) => { // ADDED
    context?.state.set("items", items); // ADDED
    return { status: "success" }; // ADDED
  }, // ADDED
}); // ADDED

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  // ADDED: instruction for the stand-in (the page gives none for ADK JS).
  instruction: `You help with the canvas "{title?}".
The current tasks: {items?}
When the user asks to add, remove or change a task, call set_items with the full updated list.
Answer questions about the tasks from the list above.`,
  tools: [setItems], // ADDED
});

const runtime = new CopilotRuntime({
  agents: {
    // CHANGED: the page's <CopilotKit> sets no agent and useAgent() passes no agentId, so the page
    // uses "the agent named \"default\"" (Tips). The quickstart registers only my_agent.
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
  basePath: "/api/copilotkit-rendering-in-app", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
