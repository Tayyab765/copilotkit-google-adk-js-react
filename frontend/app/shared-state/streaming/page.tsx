"use client";
// ADDED (whole file): the page shows no code for ADK JS ("Not available for ADK JS yet"). Only what
// its prose names: useAgent with OnStateChanged and OnRunStatusChanged, agent.state.document and
// agent.isRunning, with the quickstart's CopilotSidebar.
import { CopilotSidebar, UseAgentUpdate, useAgent } from "@copilotkit/react-core/v2"; // ADDED

export default function Page() { // ADDED
  const { agent } = useAgent({ // ADDED
    updates: [UseAgentUpdate.OnStateChanged, UseAgentUpdate.OnRunStatusChanged], // ADDED
  }); // ADDED

  return ( // ADDED
    <main> {/* ADDED */}
      <p>{agent.isRunning ? "LIVE" : "done"}</p> {/* ADDED */}
      <p>{agent.state?.document as string | undefined}</p> {/* ADDED */}
      <CopilotSidebar /> {/* ADDED */}
    </main> // ADDED
  ); // ADDED
} // ADDED
