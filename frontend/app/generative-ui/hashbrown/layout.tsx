// CHANGED: points this route at its own runtime (app/api/copilotkit-hashbrown), which carries the page's agent.
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";

export default function HashbrownLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-hashbrown" agent="my_agent" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
