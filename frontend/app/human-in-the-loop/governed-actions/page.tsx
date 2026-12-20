"use client";
// ADDED: the page shows no page, provider or agent. Mounts both of the page's components with the
// quickstart's CopilotSidebar on this page's runtime.
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2"; // ADDED
import { GovernedActionApproval, GovernedActionTool } from "./governed"; // ADDED

export default function GovernedActionsPage() { // ADDED
  return (
    // CHANGED: this page's runtime (app/api/copilotkit-governed-actions), agent id from the quickstart
    <CopilotKit runtimeUrl="/api/copilotkit-governed-actions" agent="my_agent" useSingleEndpoint={false}>
      <GovernedActionApproval /> {/* ADDED */}
      <GovernedActionTool /> {/* ADDED */}
      <CopilotSidebar /> {/* ADDED: the quickstart's chat */}
    </CopilotKit>
  );
}
