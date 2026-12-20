"use client";
// Doc: generative-ui/components/markdown-mode "Turn it on" (app/providers.tsx), verbatim except the CHANGED
// runtimeUrl, with the chat of the Components and surfaces setup (step 3) as its children.
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components-markdown-mode" /* CHANGED: doc "/api/copilotkit"; this page's own runtime (ADK JS agent) */ generativeUI={{ ui: standardUI, transport: "markdown" }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
