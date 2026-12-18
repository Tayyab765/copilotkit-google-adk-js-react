// Doc: generative-ui/components step 3 app/providers.tsx, verbatim except the CHANGED runtimeUrl.
// CHANGED: kept in this route's folder so the other routes keep the quickstart provider.
"use client";

import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import "@copilotkit/react-core/v2/styles.css";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" /* CHANGED: doc "/api/copilotkit"; this page's own runtime (ADK JS agent) */ generativeUI={{ ui: standardUI }}>
      {children}
    </CopilotKitProvider>
  );
}
