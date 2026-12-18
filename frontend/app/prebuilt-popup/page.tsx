"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/popup
// The page shows only its import lines; the example it describes ("opens the popup by default and
// customizes the input placeholder via labels") is not shown ("Not available for ADK JS yet").
import { CopilotKit, CopilotPopup } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { MainContent } from "./main-content"; // ADDED: demo component the page names, never shows
import { Suggestions } from "./suggestions"; // ADDED: demo component the page names, never shows

// ADDED: "render <CopilotPopup> as a sibling of your main content", open by default, placeholder via labels.
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-prebuilt-popup" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <MainContent />
      <CopilotPopup
        defaultOpen={true}
        labels={{
          chatInputPlaceholder: "Ask the popup anything...",
        }}
      />{/* ADDED: the props the page's prose describes */}
      <Suggestions />
    </CopilotKit>
  );
}
