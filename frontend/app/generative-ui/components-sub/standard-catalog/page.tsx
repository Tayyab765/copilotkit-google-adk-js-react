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
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: appUI }}>
      <CopilotChat agentId="genui-components" />{/* CHANGED: agentId genui-components: the doc names no agent, the quickstart runtime has no "default", and the root quickstart provider (agent="my_agent") otherwise wins; genui-components = the quickstart ADK JS agent with step 2's system prompt (harness/agents-components.ts)*/}
    </CopilotKitProvider>
  );
}
