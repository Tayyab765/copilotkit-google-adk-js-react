"use client";
// Doc: generative-ui/components/transports, "Tool transport" (the default) provider line, verbatim except the
// CHANGED runtimeUrl. The runtime is the page's own `generativeUI: true` snippet
// (app/api/copilotkit-components-transports/[[...slug]]/route.ts).
// ADDED: the CopilotKitProvider import, the stylesheet, the closing tag and a chat (agent `default`, the ADK JS
// agent of this page's runtime route; the page shows only the opening provider tag).
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED
import "@copilotkit/react-core/v2/styles.css"; // ADDED
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components-transports" /* CHANGED: doc "/api/copilotkit" */ generativeUI={{ ui: standardUI }}>
      <div style={{ height: "100vh" }}><CopilotChat /></div>{/* ADDED */}
    </CopilotKitProvider>
  );
}
