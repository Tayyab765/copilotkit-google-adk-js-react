"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/reasoning ("Custom reasoning rendering")
// The three import lines are the page's, verbatim; its page.tsx tab is empty ("Not available for ADK JS yet").
import type { CopilotChatReasoningMessage } from "@copilotkit/react-core/v2";
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { ReasoningBlock } from "./reasoning-block";

// ADDED: "pass a component to the reasoningMessage slot on messageView".
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-reasoning" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <div style={{ height: "100vh" }}>
        <CopilotChat
          messageView={{
            reasoningMessage: ReasoningBlock as typeof CopilotChatReasoningMessage,
          }}
        />
      </div>
    </CopilotKit>
  );
}
