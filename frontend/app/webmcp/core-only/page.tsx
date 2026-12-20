"use client";
// ADDED: loads the doc's webmcp.ts (CopilotKitCore, no provider, no agent) in the browser only.
import { useEffect } from "react"; // ADDED

export default function CoreOnlyPage() { // ADDED
  useEffect(() => { // ADDED
    import("./webmcp"); // ADDED
  }, []); // ADDED
  return null; // ADDED
} // ADDED
