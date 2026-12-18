"use client"; // ADDED: provider for the three chat-controls routes
// CHANGED: points this page's routes at its own runtime (app/api/copilotkit-chat-controls), quickstart agent id.
import { CopilotKit } from "@copilotkit/react-core/v2";

export default function ChatControlsLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-chat-controls" agent="my_agent" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
