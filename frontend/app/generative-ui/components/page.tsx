"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return <CopilotChat agentId="genui-components" />; // CHANGED: agentId genui-components: the doc names no agent, the quickstart runtime has no "default", and the root quickstart provider (agent="my_agent") otherwise wins; genui-components = the quickstart ADK JS agent with step 2's system prompt (harness/agents-components.ts)
}
