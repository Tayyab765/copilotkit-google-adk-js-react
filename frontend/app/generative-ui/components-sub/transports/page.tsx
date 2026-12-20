"use client";
// Doc: generative-ui/components/transports, "Tool transport" (the default) provider line, verbatim except the
// CHANGED runtimeUrl, with the chat of the Components and surfaces setup (step 3). The runtime is the page's own
// `generativeUI: true` snippet (app/api/copilotkit-components-transports/[[...slug]]/route.ts).
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import
import "@copilotkit/react-core/v2/styles.css";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components-transports" /* CHANGED: doc "/api/copilotkit" */ generativeUI={{ ui: standardUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
