// CHANGED: the agent name the Components and surfaces pages (generative-ui/components and its sub-pages) use,
// registered on the quickstart runtime (app/api/copilotkit). Those pages say "Already have CopilotKit running?
// Do step 3 only. Your runtime needs no change. ... Your agent must pass the run's tools and context to its
// model, as in step 2", but give no ADK JS agent: step 2's agent is a BuiltInAgent over TanStack AI.
// This is the quickstart's ADKJSAgent (model, app, session service, user) with step 2's system prompt as its
// instruction, as in the Deep Agents React harness (genui-components).
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";

export const harnessAgents: Record<string, ADKJSAgent> = {
  "genui-components": new ADKJSAgent({
    appName: "demo_app",
    agent: new Agent({
      name: "genui_components",
      model: "gemini-3.8-flash", // the quickstart's model
      // step 2's system prompt (the BuiltInAgent's systemPrompts), verbatim
      instruction: "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
    }),
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
};
