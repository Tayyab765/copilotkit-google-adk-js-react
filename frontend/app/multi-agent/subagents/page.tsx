"use client";
// ADDED: the page shows DelegationLog (app/delegation-log.tsx) but no page that mounts it.
import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED
import { DelegationLog } from "./delegation-log"; // ADDED

export default function SubagentsPage() { // ADDED
  return ( // ADDED
    <div style={{ display: "flex", height: "100vh" }}> {/* ADDED */}
      <aside data-testid="delegation-log" style={{ width: 420, padding: 16, overflow: "auto", borderRight: "1px solid #ddd" }}> {/* ADDED */}
        <h2>Delegations</h2> {/* ADDED */}
        <DelegationLog /> {/* ADDED */}
      </aside> {/* ADDED */}
      <div style={{ flex: 1 }}> {/* ADDED */}
        <CopilotChat /> {/* ADDED */}
      </div> {/* ADDED */}
    </div> // ADDED
  ); // ADDED
} // ADDED
