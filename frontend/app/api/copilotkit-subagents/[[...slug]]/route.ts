// Doc: google-adk-js/multi-agent/subagents. The quickstart route with the page's route.ts snippet
// ("Expose each sub-agent as a tool") in place of its agent, registered with ADKJSAgent "as in the
// quickstart".
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { InMemorySessionService } from "@google/adk";
import { randomUUID } from "node:crypto";
import { Agent, AgentTool } from "@google/adk";

const researchAgent = new Agent({
  name: "research_agent",
  model: "gemini-3.8-flash",
  description: "Gathers three to five key facts about a topic.",
  instruction: "Return three to five short, factual bullet points about the request.",
});

const writingAgent = new Agent({
  name: "writing_agent",
  model: "gemini-3.8-flash",
  description: "Writes a short paragraph from a brief and facts.",
  instruction: "Write one clear paragraph from the facts in the request.",
});

const critiqueAgent = new Agent({
  name: "critique_agent",
  model: "gemini-3.8-flash",
  description: "Reviews a draft and suggests two improvements.",
  instruction: "Suggest two concrete improvements to the draft in the request.",
});

type Delegation = { id: string; agent: string; task: string; result: string };

const agent = new Agent({
  name: "supervisor",
  model: "gemini-3.8-flash",
  instruction: `You coordinate three sub-agents. For a writing request, call
research_agent, then writing_agent with the facts, then critique_agent with
the draft. Then give the user the final text.`,
  tools: [
    new AgentTool({ agent: researchAgent }),
    new AgentTool({ agent: writingAgent }),
    new AgentTool({ agent: critiqueAgent }),
  ],
  afterToolCallback: ({ tool, args, context, response }) => {
    const id = context.functionCallId ?? randomUUID();
    const log = context.state.get<Delegation[]>("delegations") ?? [];
    context.state.set("delegations", [
      ...log.filter((entry) => entry.id !== id),
      {
        id,
        agent: tool.name,
        task: String(args.request ?? ""),
        result: String(response.result ?? ""),
      },
    ]);
    return undefined;
  },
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
  basePath: "/api/copilotkit-subagents", // CHANGED: this page's own runtime route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
