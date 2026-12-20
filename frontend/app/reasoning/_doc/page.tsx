"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/reasoning ("Custom reasoning rendering")
// The three import lines are the page's, verbatim. Its page.tsx and reasoning-block.tsx tabs are empty
// ("Not available for ADK JS yet"), so "./reasoning-block" does not exist.
import type { CopilotChatReasoningMessage } from "@copilotkit/react-core/v2";
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { ReasoningBlock } from "./reasoning-block";

export default function Page() { // ADDED: route export; the page's prose: "pass a component to the reasoningMessage slot on messageView"
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-reasoning" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <CopilotChat messageView={{ reasoningMessage: ReasoningBlock }} />
    </CopilotKit>
  );
}
