import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import { Canvas } from "./_components/Canvas"; // CHANGED: doc path "../components/Canvas" (file kept in this route's folder)

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-rendering-in-app"> {/* CHANGED: this page's runtime route */}
      <div className="app-shell">
        {/* Your app UI, driven by agent.state */}
        <Canvas />
        {/* Chat is just another consumer of the same agent */}
        <CopilotSidebar />
      </div>
    </CopilotKit>
  );
}
