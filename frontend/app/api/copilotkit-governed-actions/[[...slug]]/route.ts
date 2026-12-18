// Doc: google-adk-js/human-in-the-loop/governed-actions. The page gives no ADK JS backend: its only
// agent code is a LangChain Python tool (`agent.py`, langgraph `interrupt()`), and it points other
// frameworks to "Pausing the Agent for Input". This is the quickstart route with an ADDED instruction
// and an ADDED send_email stand-in, so the model asks approve_governed_action (the page's
// useHumanInTheLoop frontend tool) before it sends. ADK JS's requireConfirmation interrupt carries no
// `metadata.action`, so the page's useInterrupt path (GovernedActionApproval) has nothing to read.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, FunctionTool, InMemorySessionService } from "@google/adk"; // ADDED: + FunctionTool
import { z } from "zod"; // ADDED

const sendEmail = new FunctionTool({ // ADDED: stand-in for the Python send_email (no email is sent)
  name: "send_email", // ADDED
  description: "Send an email. Only call it after approve_governed_action returned approved: true.", // ADDED
  parameters: z.object({ to: z.string(), subject: z.string(), body: z.string() }), // ADDED
  execute: ({ to }) => ({ status: `Email sent to ${to}.` }), // ADDED
}); // ADDED

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: // ADDED: the page gives no instruction for ADK JS
    "Before you send any email, call approve_governed_action with id (a short unique string), " + // ADDED
    'summary, tool "send_email", reference "policy:outbound-email", verdict "require_approval" ' + // ADDED
    "and arguments {to, subject, body}. Call send_email only when the result says approved: true. " + // ADDED
    "Otherwise tell the user the email was not sent.", // ADDED
  tools: [sendEmail], // ADDED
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
  basePath: "/api/copilotkit-governed-actions", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
