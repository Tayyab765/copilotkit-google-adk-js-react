"use client";
import { CopilotKit } from "@copilotkit/react-core/v2";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // CHANGED: this page's runtime (app/api/copilotkit-state-streaming), agent id from the quickstart
    <CopilotKit runtimeUrl="/api/copilotkit-state-streaming" agent="my_agent" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
