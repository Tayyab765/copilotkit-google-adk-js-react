"use client";
// ADDED (whole file): no chat is mounted on this page, so nothing shows the agent's answer. A plain
// read-only list of agent.messages, so the run's result is visible. Not part of the doc.
import { useAgent } from "@copilotkit/react-core/v2"; // ADDED

export function Transcript() { // ADDED
  const { agent } = useAgent({ agentId: "interrupt-headless" }); // ADDED
  return ( // ADDED
    <ol data-testid="transcript"> {/* ADDED */}
      {agent.messages // ADDED
        .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content) // ADDED
        .map((m) => ( // ADDED
          <li key={m.id} data-role={m.role}> {/* ADDED */}
            <strong>{m.role}:</strong> {String(m.content)} {/* ADDED */}
          </li> // ADDED
        ))} {/* ADDED */}
    </ol> // ADDED
  ); // ADDED
} // ADDED
