// Doc: generative-ui/components, step 2 "Add the runtime and an agent" (React tab),
// app/api/copilotkit/[[...slug]]/route.ts, verbatim. Kept here (a private folder, not served) as the
// doc's own runtime: it is a BuiltInAgent over TanStack AI with OpenAI, not an ADK JS agent, and its
// packages (@tanstack/ai, @tanstack/ai-openai) are not installed in this harness. As the page says ("Already
// have CopilotKit running? Do step 3 only."), the pages use the quickstart runtime (app/api/copilotkit) and agent genui-components (harness/agents-components.ts).
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import {
  BuiltInAgent,
  convertInputToTanStackAI,
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts, tools } = convertInputToTanStackAI(input);
    return chat({
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts: [
        "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
        ...systemPrompts,
      ],
      tools,
      abortController,
    });
  },
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit" });

export const GET = handler;
export const POST = handler;
