// CHANGED: points this route at its own runtime (app/api/copilotkit-mcp-apps), whose agent the page registers as
// "default".
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";

export default function McpAppsLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-mcp-apps" agent="default" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
