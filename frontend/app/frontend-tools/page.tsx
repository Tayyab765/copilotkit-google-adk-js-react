"use client"; // ADDED: Next.js route rendering client components
// ADDED (whole file): "Render <BackgroundTool /> anywhere inside your CopilotKit provider." The page
// shows no provider or chat for it ("ADK JS has no live demo on these pages yet").
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { BackgroundTool } from "./background-tool";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-frontend-tools" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <BackgroundTool />
      <div style={{ height: "100vh", maxWidth: 720, margin: "0 auto" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
