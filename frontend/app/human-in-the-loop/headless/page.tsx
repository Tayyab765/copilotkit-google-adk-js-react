"use client";
// ADDED: the page shows HeadlessInterruptPanel but no page that mounts it. "No chat needs to be mounted."
import { HeadlessInterruptPanel } from "./headless-panel"; // ADDED
import { Transcript } from "./transcript"; // ADDED

export default function HeadlessPage() { // ADDED
  return ( // ADDED
    <main style={{ padding: 24 }}> {/* ADDED */}
      <HeadlessInterruptPanel /> {/* ADDED */}
      <Transcript /> {/* ADDED: shows the agent's reply; not in the doc */}
    </main> // ADDED
  ); // ADDED
} // ADDED
