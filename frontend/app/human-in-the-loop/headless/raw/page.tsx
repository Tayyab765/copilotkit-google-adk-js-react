"use client";
// ADDED: mounts the doc's HeadlessInterruptPanelRaw (evidence route: useHeadlessInterrupt is undefined).
import { HeadlessInterruptPanelRaw } from "./headless-panel-raw"; // ADDED

export default function HeadlessRawPage() { // ADDED
  return <HeadlessInterruptPanelRaw />; // ADDED
} // ADDED
