"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/chat-controls ("Capture message feedback (thumbs up / down)")
import { CopilotChat } from "@copilotkit/react-core/v2";

// ADDED: `analytics` is used by the snippet but never defined. Stand-in that logs each call on the page.
const analytics = {
  track: (event: string, props: Record<string, unknown>) => {
    console.log("analytics.track", event, props);
    const el = document.getElementById("feedback-log");
    if (el) el.textContent += `${event} ${JSON.stringify(props)}\n`;
  },
};

export default function Page() {
  return (
    <main style={{ height: "100vh", display: "flex", flexDirection: "column" }}>{/* ADDED: layout */}
      <pre id="feedback-log" data-testid="feedback-log" style={{ padding: 8 }} />{/* ADDED: shows analytics.track calls */}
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
    </main>
  );
}
