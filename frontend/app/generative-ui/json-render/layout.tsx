// CHANGED: points this route at its own runtime (app/api/copilotkit-json-render), which carries the page's agent.
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";

export default function JsonRenderLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-json-render" agent="my_agent" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
