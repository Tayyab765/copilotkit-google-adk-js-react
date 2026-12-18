"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/sidebar
// The page shows only its import lines; the "Configuring the sidebar" example ("opens the sidebar
// by default and targets a named agent") is empty ("Not available for ADK JS yet").
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { MainContent } from "./main-content"; // ADDED: demo component the page names, never shows
import { Suggestions } from "./suggestions"; // ADDED: demo component the page names, never shows

// ADDED: "drop <CopilotSidebar> alongside your main content", opened by default (the page's prose).
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-prebuilt-sidebar" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <MainContent />
      <CopilotSidebar agentId="my_agent" defaultOpen={true} />{/* ADDED: props from the page's prop table */}
      <Suggestions />
    </CopilotKit>
  );
}
