"use client";
// ADDED: the step's app/page.tsx holds only MeetingPicker; the page says the element "renders in
// <CopilotChat> (or CopilotSidebar) while the run waits". This page mounts it beside a chat.
// The "Ask before a tool runs" step (file_manager + ToolApproval) is at ./confirm.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED
import { MeetingPicker } from "./meeting-picker"; // ADDED

export default function UseInterruptPage() { // ADDED
  return (
    // CHANGED: this page's runtime (scheduler agent), agent id from the quickstart
    <CopilotKit runtimeUrl="/api/copilotkit-human-in-the-loop-interrupt" agent="my_agent" useSingleEndpoint={false}>
      <MeetingPicker />
      <div style={{ height: "100vh" }}> {/* ADDED */}
        <CopilotChat /> {/* ADDED */}
      </div>
    </CopilotKit>
  );
}
