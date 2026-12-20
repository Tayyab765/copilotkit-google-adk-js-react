"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/chat
// The page shows only its import lines ("Basic setup"); its "Code example" is empty ("Not available
// for ADK JS yet") and names a `useAgenticChatSuggestions` demo hook it never shows (not built).
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

// ADDED: "Wrap your app in <CopilotKit> once ... and render <CopilotChat> inside the layout of your choosing".
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-prebuilt-chat" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <CopilotChat />
    </CopilotKit>
  );
}
