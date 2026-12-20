"use client";
// The Styling page themes the surfaces of the A2UI page's setup and has no agent or page of its own. The surfaces
// come from the A2UI page's "Enable on the runtime without a catalog" setup (app/api/copilotkit-a2ui-styling),
// with the quickstart's provider and chat.
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-a2ui-styling" /* CHANGED: own runtime route */>
      <CopilotChat />
    </CopilotKit>
  );
}
