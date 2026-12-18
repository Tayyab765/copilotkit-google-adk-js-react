// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/mcp-apps, "No frontend renderer needed": "A plain
// <CopilotChat /> is enough ... In your app, render <CopilotChat /> in its place."
// ADDED: the page around it (the page shows no page file); the provider is this route's layout.tsx.
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

export default function McpAppsPage() {
  return (
    <div style={{ height: "100vh" }}>
      <CopilotChat />
    </div>
  );
}
