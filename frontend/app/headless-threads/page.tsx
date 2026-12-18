"use client"; // ADDED: Next.js route rendering client components
// ADDED (whole file): the page shows App.tsx but not where it is mounted. Provider on this page's
// runtime (app/api/copilotkit-headless-threads), agent "default" (the id the page's runtime and
// useThreads({ agentId: "default" }) use).
import { CopilotKit } from "@copilotkit/react-core/v2";
import { App } from "./App";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-headless-threads" agent="default" useSingleEndpoint={false}>{/* CHANGED: this page's runtime */}
      <div style={{ height: "100vh" }}>
        <App />
      </div>
    </CopilotKit>
  );
}
