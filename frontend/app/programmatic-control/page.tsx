"use client"; // ADDED: Next.js route rendering client components
// ADDED: the page shows AgentTrigger but not where it is mounted. Provider on the doc's route (agent
// "interrupt-headless", the id the route registers), the trigger, and the last message, as the page says:
// "The agent's reply arrives in agent.messages. To see it, render the last message, for example
// agent.messages.at(-1)?.content."
import { CopilotKit, useAgent } from "@copilotkit/react-core/v2";
import { AgentTrigger } from "./agent-trigger";

function LastMessage() {
  const { agent } = useAgent({ agentId: "interrupt-headless" });
  return <p>{agent.messages.at(-1)?.content}</p>;
}

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-programmatic-control" agent="interrupt-headless" useSingleEndpoint={false}>{/* CHANGED: this page's runtime */}
      <AgentTrigger agentId="interrupt-headless" />
      <LastMessage />
    </CopilotKit>
  );
}
