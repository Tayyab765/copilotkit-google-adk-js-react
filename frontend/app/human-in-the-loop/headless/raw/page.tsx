"use client";
// ADDED: mounts the doc's HeadlessInterruptPanelRaw (evidence route: useHeadlessInterrupt is undefined).
import { HeadlessInterruptPanelRaw } from "./headless-panel-raw"; // ADDED

export default function HeadlessRawPage() { // ADDED
  return <main style={{ padding: 24 }}><HeadlessInterruptPanelRaw /></main>; // ADDED
} // ADDED
