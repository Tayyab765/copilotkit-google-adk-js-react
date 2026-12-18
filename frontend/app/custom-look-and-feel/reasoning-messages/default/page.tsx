"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/reasoning-messages ("Default Behavior")
// ADDED (whole file): "Connect your agent to CopilotKit. You do not need extra props or configuration",
// but the sample is "Not available for ADK JS yet". A plain chat on this page's runtime.
import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return <CopilotChat />;
}
