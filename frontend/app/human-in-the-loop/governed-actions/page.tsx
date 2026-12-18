"use client";
// ADDED: the page shows no page, provider or agent. Mounts both of the page's components beside a
// chat on this page's runtime.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED
import { GovernedActionApproval, GovernedActionTool } from "./governed"; // ADDED

export default function GovernedActionsPage() { // ADDED
  return (
    // CHANGED: this page's runtime (app/api/copilotkit-governed-actions), agent id from the quickstart
    <CopilotKit runtimeUrl="/api/copilotkit-governed-actions" agent="my_agent" useSingleEndpoint={false}>
      <GovernedActionApproval /> {/* ADDED */}
      <GovernedActionTool /> {/* ADDED */}
      <div style={{ height: "100vh" }}> {/* ADDED */}
        <CopilotChat /> {/* ADDED */}
      </div>
    </CopilotKit>
  );
}
