"use client";
// Doc: generative-ui/components/transports, "Tool transport" (the default) provider line, verbatim, with
// the chat of the Components and surfaces setup (step 3). The page's runtime snippet (`generativeUI: true`) is kept
// in _doc/route.ts; the page runs on the single Components and surfaces runtime (app/api/copilotkit).
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import
import "@copilotkit/react-core/v2/styles.css";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: standardUI }}>
      <CopilotChat agentId="genui-components" />{/* CHANGED: agentId genui-components: the doc names no agent, the quickstart runtime has no "default", and the root quickstart provider (agent="my_agent") otherwise wins; genui-components = the quickstart ADK JS agent with step 2's system prompt (harness/agents-components.ts) */}
    </CopilotKitProvider>
  );
}
