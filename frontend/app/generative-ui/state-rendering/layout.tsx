// CHANGED: points this route at its own runtime (app/api/copilotkit-state-rendering), which carries the page's agent.
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";

export default function StateRenderingLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-state-rendering" agent="my_agent" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
