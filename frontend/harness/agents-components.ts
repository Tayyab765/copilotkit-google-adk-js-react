// CHANGED: the single agent of the Components and surfaces pages (generative-ui/components and all eight
// sub-pages), registered on the one runtime they share: the quickstart's app/api/copilotkit, as in the Deep
// Agents, AG2 and Agno React harnesses. The pages say "Already have CopilotKit running? Do step 3 only. Your
// runtime needs no change. ... Your agent must pass the run's tools and context to its model, as in step 2",
// but give no ADK JS agent: step 2's agent is a BuiltInAgent over TanStack AI (kept in
// app/generative-ui/components/_doc/route.ts). This is an ADKJSAgent with step 2's system prompt as its
// instruction, as Deep Agents' genui-components uses it; the model is the ADK JS pages' Gemini model
// (@google/adk 2.7 has no OpenAI model for step 2's gpt-6-luna).
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";

export const harnessAgents: Record<string, ADKJSAgent> = {
  "genui-components": new ADKJSAgent({
    appName: "demo_app",
    agent: new Agent({
      name: "genui_components",
      model: "gemini-3.8-flash", // the ADK JS pages' model
      // step 2's system prompt (the BuiltInAgent's systemPrompts), verbatim
      instruction: "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
    }),
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
};
