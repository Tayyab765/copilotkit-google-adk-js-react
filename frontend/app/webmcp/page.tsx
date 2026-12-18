"use client";
// ADDED: the page shows only the OrderSearch component and says "Add the line to a tool inside your
// CopilotKitProvider". Mounted under the quickstart's provider (app/providers.tsx, my_agent), with a
// chat so the agent can call the tool too, and a toggle to check that unmounting unregisters it.
import { useState } from "react"; // ADDED
import { CopilotSidebar } from "@copilotkit/react-core/v2"; // ADDED
import { OrderSearch } from "./OrderSearch"; // ADDED

export default function WebMcpPage() { // ADDED
  const [mounted, setMounted] = useState(true); // ADDED
  return ( // ADDED
    <main style={{ padding: 24 }}> {/* ADDED */}
      <button data-testid="toggle" onClick={() => setMounted((m) => !m)}> {/* ADDED */}
        {mounted ? "Unmount OrderSearch" : "Mount OrderSearch"} {/* ADDED */}
      </button> {/* ADDED */}
      {mounted && <OrderSearch />} {/* ADDED */}
      <CopilotSidebar /> {/* ADDED */}
    </main> // ADDED
  ); // ADDED
} // ADDED
