"use client";
// Doc: generative-ui/components/standard-catalog "Drop components" (appUI with standardUI.omit), verbatim,
// given to the provider as in "Use it as it is", with the chat of the Components and surfaces setup (step 3).
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import
import "@copilotkit/react-core/v2/styles.css";
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" agentId="my_agent" /* CHANGED: agentId my_agent, the quickstart ADK JS agent ("Already have CopilotKit running? Do step 3 only. Your runtime needs no change."); the doc provider names no agent and this runtime has no "default" */ generativeUI={{ ui: appUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
