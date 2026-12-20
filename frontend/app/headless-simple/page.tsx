"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/headless-ui
// The page has no code for ADK JS: every sample (minimal example, message list, MessageList, per-role
// dispatch, tool-call composition, bubble chrome) is "Not available for ADK JS yet". Nothing to build:
// this route only mounts the quickstart provider on this page's runtime.
import { CopilotKit } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-headless-ui" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      {null}
    </CopilotKit>
  );
}
