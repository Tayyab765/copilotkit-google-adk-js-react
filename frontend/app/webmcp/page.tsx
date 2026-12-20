"use client";
// ADDED: the page shows only the OrderSearch component and says "Add the line to a tool inside your
// CopilotKitProvider". Mounted under the quickstart's provider (app/providers.tsx, my_agent) with the
// quickstart's CopilotSidebar.
import { CopilotSidebar } from "@copilotkit/react-core/v2"; // ADDED
import { OrderSearch } from "./OrderSearch"; // ADDED

export default function WebMcpPage() { // ADDED
  return ( // ADDED
    <main> {/* ADDED */}
      <OrderSearch /> {/* ADDED */}
      <CopilotSidebar /> {/* ADDED */}
    </main> // ADDED
  ); // ADDED
} // ADDED
