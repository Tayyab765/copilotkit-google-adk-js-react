"use client";
// ADDED: the page shows DelegationLog (app/delegation-log.tsx) but no page that mounts it. Mounted with
// the quickstart's CopilotSidebar.
import { CopilotSidebar } from "@copilotkit/react-core/v2"; // ADDED
import { DelegationLog } from "./delegation-log"; // ADDED

export default function SubagentsPage() { // ADDED
  return ( // ADDED
    <main> {/* ADDED */}
      <DelegationLog /> {/* ADDED */}
      <CopilotSidebar /> {/* ADDED */}
    </main> // ADDED
  ); // ADDED
} // ADDED
