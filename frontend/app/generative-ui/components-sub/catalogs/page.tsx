"use client";
// Doc: generative-ui/components/catalogs "Then give it to the provider" (React tab), with the chat of the
// Components and surfaces setup (step 3, app/page.tsx).
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import
import "@copilotkit/react-core/v2/styles.css";
import { shopUI } from "./catalog";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components-catalogs" /* CHANGED: doc "/api/copilotkit"; this page's own runtime (ADK JS agent) */ generativeUI={{ ui: shopUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
