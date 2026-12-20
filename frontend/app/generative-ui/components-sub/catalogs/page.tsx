"use client";
// Doc: generative-ui/components/catalogs "Then give it to the provider" (React tab), with the chat of the
// Components and surfaces setup (step 3, app/page.tsx).
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import
import "@copilotkit/react-core/v2/styles.css";
import { shopUI } from "./catalog";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" agentId="my_agent" /* CHANGED: agentId my_agent, the quickstart ADK JS agent ("Already have CopilotKit running? Do step 3 only. Your runtime needs no change."); the doc provider names no agent and this runtime has no "default" */ generativeUI={{ ui: shopUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
