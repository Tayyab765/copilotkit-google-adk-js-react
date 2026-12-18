"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/voice ("Frontend")
// ADDED (whole file): the frontend sample is "Not available for ADK JS yet". The page's prose:
// "Render <CopilotChat /> from @copilotkit/react-core/v2" with runtimeUrl="/api/copilotkit-voice".
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-voice" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: the quickstart's agent id */}
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
