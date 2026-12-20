// Doc: generative-ui/components step 3 app/providers.tsx, verbatim except the CHANGED agentId.
// CHANGED: kept in this route's folder so the other routes keep the quickstart provider.
"use client";

import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import "@copilotkit/react-core/v2/styles.css";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" agentId="my_agent" /* CHANGED: agentId my_agent, the quickstart ADK JS agent ("Already have CopilotKit running? Do step 3 only. Your runtime needs no change."); the doc provider names no agent and this runtime has no "default" */ generativeUI={{ ui: standardUI }}>
      {children}
    </CopilotKitProvider>
  );
}
