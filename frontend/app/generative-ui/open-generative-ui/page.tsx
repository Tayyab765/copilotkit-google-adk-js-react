// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/open-generative-ui, "Drop <CopilotChat /> into the
// page": "Wrap your app in CopilotKit and render <CopilotChat />" (the code sample under it is empty for ADK JS).
// ADDED: the page around it; the provider is this route's layout.tsx.
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

export default function OpenGenerativeUiPage() {
  return (
    <div style={{ height: "100vh" }}>
      <CopilotChat />
    </div>
  );
}
