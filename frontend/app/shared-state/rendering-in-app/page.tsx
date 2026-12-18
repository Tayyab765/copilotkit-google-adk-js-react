import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import { Canvas } from "./_components/Canvas"; // CHANGED: doc path "../components/Canvas" (file kept in this route's folder)
import { ToggleItems } from "./_components/ToggleItems"; // ADDED: calls the doc's toggleItem

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-rendering-in-app"> {/* CHANGED: this page's runtime route */}
      <div className="app-shell">
        {/* Your app UI, driven by agent.state */}
        <Canvas />
        <ToggleItems /> {/* ADDED: the page never shows where toggleItem is called */}
        {/* Chat is just another consumer of the same agent */}
        <CopilotSidebar />
      </div>
    </CopilotKit>
  );
}
