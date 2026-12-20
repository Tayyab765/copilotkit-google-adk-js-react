"use client";
// ADDED: the page shows no page for ADK JS ("ADK JS has no live demo on these pages yet"). Mounts the
// doc's NotesPanel under <CopilotKit> with the quickstart's CopilotSidebar.
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2"; // ADDED
import { NotesPanel } from "./notes-panel"; // ADDED

export default function Page() { // ADDED
  return (
    // CHANGED: this page's runtime (app/api/copilotkit-shared-state), agent id from the quickstart
    <CopilotKit runtimeUrl="/api/copilotkit-shared-state" agent="my_agent" useSingleEndpoint={false}>
      <main>
        <NotesPanel />
        <CopilotSidebar />
      </main>
    </CopilotKit>
  );
}
