"use client"; // ADDED: provider for the slots routes
// CHANGED: points this page's routes at its own runtime (app/api/copilotkit-slots), quickstart agent id.
import { CopilotKit } from "@copilotkit/react-core/v2";

export default function SlotsLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-slots" agent="my_agent" useSingleEndpoint={false}>
      <div style={{ height: "100vh" }}>{children}</div>
    </CopilotKit>
  );
}
