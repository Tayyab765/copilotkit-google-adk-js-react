"use client";
// ADDED: page. Provider line is the doc's ("Then give it to the provider"), plus a CopilotChat.
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { shopUI } from "./catalog";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components-catalogs" /* CHANGED: doc "/api/copilotkit"; this page's own runtime (ADK JS agent) */ generativeUI={{ ui: shopUI }}>
      <div style={{ height: "100vh" }}><CopilotChat /></div>
    </CopilotKitProvider>
  );
}
