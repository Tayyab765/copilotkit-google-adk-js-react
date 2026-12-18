"use client";
// ADDED: the "Ask before a tool runs" step of human-in-the-loop/useInterrupt: ToolApproval beside a
// chat, on the file_manager agent's runtime.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED
import { ToolApproval } from "./tool-approval"; // ADDED

export default function ToolApprovalPage() { // ADDED
  return (
    // CHANGED: this page's runtime (file_manager agent), agent id from the quickstart
    <CopilotKit runtimeUrl="/api/copilotkit-human-in-the-loop-confirm" agent="my_agent" useSingleEndpoint={false}>
      <ToolApproval />
      <div style={{ height: "100vh" }}> {/* ADDED */}
        <CopilotChat /> {/* ADDED */}
      </div>
    </CopilotKit>
  );
}
