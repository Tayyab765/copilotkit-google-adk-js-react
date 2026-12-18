"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/css
// The page's own demo code (the scoped theme.css, its import, the [data-copilotkit] overrides and the
// user-bubble block) is not shown ("Not available for ADK JS yet"). This route applies the page's
// globals.css blocks (./globals.css) and its "Custom Labels" snippet. The v1-only snippets
// (CopilotKitCSSProperties from @copilotkit/react-ui, the `icons` prop) are not built: the page says v2 has neither.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: the page's v2 components
import "./globals.css"; // CHANGED: the page's globals.css blocks, scoped to this route

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-css" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <div className="my-chat" style={{ height: "100vh" }}>{/* ADDED: the `.my-chat` wrapper the page's first v2 rule targets */}
<CopilotChat
  labels={{
    welcomeMessageText: "Hello! How can I help you today?",
    modalHeaderTitle: "My Copilot",
    chatInputPlaceholder: "Ask me anything!",
  }}
/>
      </div>
    </CopilotKit>
  );
}
