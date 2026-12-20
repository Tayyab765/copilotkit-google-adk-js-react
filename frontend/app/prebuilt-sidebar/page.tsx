"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/sidebar
// The page shows only its import lines; the "Configuring the sidebar" example ("opens the sidebar
// by default and targets a named agent") is empty ("Not available for ADK JS yet"), and the
// `<MainContent />` / `<Suggestions />` demo components it names are never shown (not built).
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

// ADDED: "Wrap your app in <CopilotKit> once ... and drop <CopilotSidebar> alongside your main content".
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-prebuilt-sidebar" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <CopilotSidebar />
    </CopilotKit>
  );
}
