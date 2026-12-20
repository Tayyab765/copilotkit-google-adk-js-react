"use client";
// Doc: generative-ui/components/from-a2ui "After" catalog (appUI acme/flights@1) and "After" provider, verbatim,
// with the chat of the Components and surfaces setup (step 3). ADDED: the `Airport` and `Arrow` components
// (the page keeps "your renderers" as they are but never shows them).
import { z } from "zod"; // ADDED: import for `z`, used by the catalog
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import
import "@copilotkit/react-core/v2/styles.css";
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";

function Airport({ code, city }: { code: string; city: string }) { // ADDED: renderer the page never shows
  return <div className="inline-block border rounded p-2 text-center"><b>{code}</b><div className="text-xs">{city}</div></div>;
}
function Arrow() { // ADDED: renderer the page never shows
  return <span className="mx-2 text-xl">→</span>;
}

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: appUI }}>
      <CopilotChat agentId="genui-components" />{/* CHANGED: agentId genui-components: the doc names no agent, the quickstart runtime has no "default", and the root quickstart provider (agent="my_agent") otherwise wins; genui-components = the quickstart ADK JS agent with step 2's system prompt (harness/agents-components.ts) */}
    </CopilotKitProvider>
  );
}
