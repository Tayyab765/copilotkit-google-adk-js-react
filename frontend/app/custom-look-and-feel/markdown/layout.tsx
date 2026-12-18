"use client"; // ADDED: provider for the markdown routes
// CHANGED: points this page's routes at its own runtime (app/api/copilotkit-markdown), quickstart agent id.
import { CopilotKit } from "@copilotkit/react-core/v2";

export default function MarkdownLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-markdown" agent="my_agent" useSingleEndpoint={false}>
      <div style={{ height: "100vh" }}>{children}</div>
    </CopilotKit>
  );
}
