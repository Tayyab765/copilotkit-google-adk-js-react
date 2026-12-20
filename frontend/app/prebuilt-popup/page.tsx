"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/popup
// The page shows only its import lines; the example it describes ("opens the popup by default and
// customizes the input placeholder via labels") is not shown ("Not available for ADK JS yet"), and the
// `<MainContent />` / `<Suggestions />` demo components it names are never shown (not built).
import { CopilotKit, CopilotPopup } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

// ADDED: "Wrap your app in <CopilotKit> once ... and render <CopilotPopup> as a sibling of your main content".
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-prebuilt-popup" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <CopilotPopup />
    </CopilotKit>
  );
}
