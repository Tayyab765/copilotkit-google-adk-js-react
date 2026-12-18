"use client";
// Doc: generative-ui/components/theming - the `theme` option (first block, React tab), verbatim except the
// CHANGED runtimeUrl. ADDED: the imports, closing tag and a chat (agent `default`, the ADK JS agent of this page's runtime route).
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

export default function Page() {
  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit-components-theming" /* CHANGED: doc "/api/copilotkit"; this page's own runtime (ADK JS agent) */
      generativeUI={{
        ui: standardUI,
        theme: {
          "--a2ui-color-accent": "#d97706",
          "--a2ui-font-family": "Inter, sans-serif",
          "--a2ui-radius-md": "10px",
        },
      }}
    >
      <div style={{ height: "100vh" }}><CopilotChat /></div>
    </CopilotKitProvider>
  );
}
