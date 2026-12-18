// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-rendering (app/page.tsx), verbatim. Folder layout mirrors the doc (app/, components/, lib/) so its relative imports resolve unchanged.
"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { ToolRenderers } from "./tool-renderers";

export default function Page() {
  return (
    // Use the agent name you registered on CopilotRuntime
    <CopilotKit runtimeUrl="/api/copilotkit-tool-rendering" agent="default"> {/* CHANGED: this page's own runtime route (doc: /api/copilotkit) */}
      <ToolRenderers />
      <CopilotChat agentId="default" />
    </CopilotKit>
  );
}
