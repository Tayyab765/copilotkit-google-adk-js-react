"use client";
// ADDED (whole file): the page describes the frontend in prose only ("useAgent with OnStateChanged
// ... Add OnRunStatusChanged if you want a LIVE / done indicator ... agent.state.document",
// "agent.isRunning") and shows no code. Smallest component that follows that prose.
import { CopilotChat, UseAgentUpdate, useAgent } from "@copilotkit/react-core/v2"; // ADDED

export default function StateStreamingPage() { // ADDED
  const { agent } = useAgent({ // ADDED
    updates: [UseAgentUpdate.OnStateChanged, UseAgentUpdate.OnRunStatusChanged], // ADDED
  }); // ADDED
  const document = (agent.state?.document as string | undefined) ?? ""; // ADDED

  return ( // ADDED
    <div style={{ display: "flex", height: "100vh" }}> {/* ADDED */}
      <section style={{ width: 420, padding: 16, borderRight: "1px solid #ddd" }}> {/* ADDED */}
        <h2> {/* ADDED */}
          Document <span data-testid="stream-status">{agent.isRunning ? "LIVE" : "done"}</span> {/* ADDED */}
        </h2> {/* ADDED */}
        <pre data-testid="document" style={{ whiteSpace: "pre-wrap" }}>{document}</pre> {/* ADDED */}
      </section> {/* ADDED */}
      <div style={{ flex: 1 }}> {/* ADDED */}
        <CopilotChat /> {/* ADDED */}
      </div> {/* ADDED */}
    </div> // ADDED
  ); // ADDED
} // ADDED
