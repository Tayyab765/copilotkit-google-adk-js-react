"use client"; // ADDED: provider for the reasoning-messages routes
// CHANGED: points this page's routes at its own runtime (app/api/copilotkit-reasoning-messages), quickstart agent id.
import { CopilotKit } from "@copilotkit/react-core/v2";

export default function ReasoningMessagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-reasoning-messages" agent="my_agent" useSingleEndpoint={false}>
      <div style={{ height: "100vh" }}>{children}</div>
    </CopilotKit>
  );
}
