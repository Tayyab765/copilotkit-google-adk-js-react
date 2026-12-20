// ADDED: the page shows NotesPanel but no page that renders it or a chat to talk to the agent. The panel next to a
// chat; the provider is this route's layout.tsx.
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { NotesPanel } from "./notes-panel";

export default function StateRenderingPage() {
  return (
    <>
      <NotesPanel />
      <CopilotChat />
    </>
  );
}
