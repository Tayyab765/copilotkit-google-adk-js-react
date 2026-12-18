"use client"; // ADDED: client component
// Doc: https://docs.copilotkit.ai/google-adk-js/headless-threads ("Switch between threads", App.tsx), verbatim
import { CopilotChat } from "@copilotkit/react-core/v2"; // [!code highlight]
import { useState } from "react";
import { ThreadSidebar } from "./ThreadSidebar"; // ADDED: the page's App.tsx uses ThreadSidebar without importing it

export // ADDED: rendered by this route's page.tsx
function App() {
  const [activeThreadId, setActiveThreadId] = useState<string | undefined>();

  return (
    <div className="flex">
      <ThreadSidebar onSelectThread={setActiveThreadId} />
      <CopilotChat threadId={activeThreadId} /> {/* [!code highlight] */}
    </div>
  );
}
