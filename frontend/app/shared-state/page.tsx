"use client";
// ADDED: the page shows no page or layout for ADK JS ("ADK JS has no live demo on these pages yet").
// Mounts the doc's NotesPanel (app/notes-panel.tsx) beside a chat, on this page's own runtime.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED
import { NotesPanel } from "./notes-panel"; // ADDED
import { LanguageHint } from "./language-hint"; // ADDED

export default function SharedStatePage() { // ADDED
  return (
    // CHANGED: this page's runtime (app/api/copilotkit-shared-state), agent id from the quickstart
    <CopilotKit runtimeUrl="/api/copilotkit-shared-state" agent="my_agent" useSingleEndpoint={false}>
      <div style={{ display: "flex", height: "100vh" }}> {/* ADDED */}
        <aside style={{ width: 320, padding: 16, borderRight: "1px solid #ddd" }}> {/* ADDED */}
          <h2>Notes</h2> {/* ADDED */}
          <NotesPanel />
          <LanguageHint /> {/* ADDED: the "Writing agent state" fragment */}
        </aside>
        <div style={{ flex: 1 }}> {/* ADDED */}
          <CopilotChat /> {/* ADDED */}
        </div>
      </div>
    </CopilotKit>
  );
}
