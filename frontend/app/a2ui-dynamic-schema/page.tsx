"use client";
// Doc: generative-ui/a2ui/dynamic-schema. The page says "Not available for ADK JS yet" and its steps show no
// code. Step 4 "Pass the catalog to the provider": "A single prop (`a2ui={{ catalog }}`) is all the frontend
// needs ... use your own runtime URL and your own chat". The page never defines `catalog`.
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-a2ui-dynamic" // CHANGED: own runtime route
      agent="my_agent" // CHANGED: the page names no agent; the quickstart's id
      a2ui={{ catalog }}
    >
      <CopilotChat />
    </CopilotKit>
  );
}
