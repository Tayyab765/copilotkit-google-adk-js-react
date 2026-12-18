"use client";
// ADDED: the Styling page themes A2UI surfaces but has no agent or page of its own; the surfaces come from
// the A2UI page's "Enable on the runtime" setup with an ADK JS agent (app/api/copilotkit-a2ui-styling).
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-a2ui-styling" /* CHANGED: own runtime route */>
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
