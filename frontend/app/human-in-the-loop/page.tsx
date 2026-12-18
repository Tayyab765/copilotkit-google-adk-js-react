"use client";
// ADDED: the page's step 1 is titled app/page.tsx but holds only the BookCallTool component; it
// says "Render <BookCallTool /> inside your CopilotKit provider". This page does that, with a chat.
// (Steps 2-4 of this page are the same code as human-in-the-loop/useInterrupt: built there.)
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED
import { BookCallTool } from "./book-call-tool"; // ADDED

export default function HitlPage() { // ADDED
  return (
    // CHANGED: this page's runtime (app/api/copilotkit-human-in-the-loop), agent id from the quickstart
    <CopilotKit runtimeUrl="/api/copilotkit-human-in-the-loop" agent="my_agent" useSingleEndpoint={false}>
      <BookCallTool />
      <div style={{ height: "100vh" }}> {/* ADDED */}
        <CopilotChat /> {/* ADDED */}
      </div>
    </CopilotKit>
  );
}
