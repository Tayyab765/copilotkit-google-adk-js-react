// CHANGED: points this route at its own runtime (app/api/copilotkit-open-generative-ui), where openGenerativeUI is on.
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";
import { openGenUiSandboxFunctions } from "./sandbox-functions"; // ADDED: import

export default function OpenGenerativeUiLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-open-generative-ui"
      agent="my_agent"
      useSingleEndpoint={false}
      // ADDED: "Pass the array to openGenerativeUI.sandboxFunctions on CopilotKit:" is followed by an empty sample
      // ("Not available for ADK JS yet") on the page. The prop as that sentence names it.
      openGenerativeUI={{ sandboxFunctions: openGenUiSandboxFunctions }}
    >
      {children}
    </CopilotKit>
  );
}
