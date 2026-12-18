// CHANGED: points this route at its own runtime (app/api/copilotkit-tool-based), which carries the page's agent.
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";

export default function ToolBasedLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-tool-based" agent="my_agent" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
