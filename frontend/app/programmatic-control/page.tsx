"use client"; // ADDED: Next.js route rendering client components
// ADDED: the page shows AgentTrigger but not where it is mounted. Provider on the doc's route
// (agent "interrupt-headless", the id the route registers), the trigger, and a chat that shows the
// messages the button sends ("The agent's reply arrives in agent.messages").
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { AgentTrigger } from "./agent-trigger";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-programmatic-control" agent="interrupt-headless" useSingleEndpoint={false}>{/* CHANGED: this page's runtime */}
      <div style={{ padding: 12, display: "flex", gap: 8 }}>
        <AgentTrigger agentId="interrupt-headless" />
      </div>
      <div style={{ height: "85vh" }}>
        <CopilotChat agentId="interrupt-headless" />
      </div>
    </CopilotKit>
  );
}
