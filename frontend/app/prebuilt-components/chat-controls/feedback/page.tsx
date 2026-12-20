"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/chat-controls ("Capture message feedback (thumbs up / down)"), verbatim.
// `analytics` is used by the snippet but never defined or imported on the page (not built).
import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() { // ADDED: route export
  return (
<CopilotChat
  messageView={{
    assistantMessage: {
      onThumbsUp: (message) => {
        analytics.track("feedback", { messageId: message.id, value: "up" });
      },
      onThumbsDown: (message) => {
        analytics.track("feedback", { messageId: message.id, value: "down" });
      },
    },
  }}
/>
  );
}
