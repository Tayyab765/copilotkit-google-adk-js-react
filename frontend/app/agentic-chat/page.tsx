"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/chat
// The page shows only its import lines ("Basic setup") and an empty "Code example" ("Not available
// for ADK JS yet"). Everything below the imports is ADDED: the smallest page that renders the chat.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { useAgenticChatSuggestions } from "./suggestions"; // ADDED: the doc's "demo hook", never shown

// ADDED: "Wrap your app in <CopilotKit> once ... and render <CopilotChat> inside the layout of your choosing".
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-prebuilt-chat" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <Chat />
    </CopilotKit>
  );
}

// ADDED: "A component that renders the chat" (the doc's code example is empty).
function Chat() {
  useAgenticChatSuggestions();
  return (
    <div style={{ height: "100vh" }}>
      <CopilotChat />
    </div>
  );
}
