"use client";
// Doc: generative-ui/components/markdown-mode "Turn it on" (app/providers.tsx), verbatim except the CHANGED
// agentId, with the chat of the Components and surfaces setup (step 3) as its children.
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" agentId="my_agent" /* CHANGED: agentId my_agent, the quickstart ADK JS agent ("Already have CopilotKit running? Do step 3 only. Your runtime needs no change."); the doc provider names no agent and this runtime has no "default" */ generativeUI={{ ui: standardUI, transport: "markdown" }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
