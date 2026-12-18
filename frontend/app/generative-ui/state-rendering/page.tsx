// ADDED: the page shows NotesPanel but no page that renders it or a chat to talk to the agent. The panel next to a
// chat; the provider is this route's layout.tsx.
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { NotesPanel } from "./notes-panel";

export default function StateRenderingPage() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <aside style={{ width: 320, padding: 16, borderRight: "1px solid #e5e5e5" }}>
        <NotesPanel />
      </aside>
      <div style={{ flex: 1 }}>
        <CopilotChat className="h-full" />
      </div>
    </div>
  );
}
