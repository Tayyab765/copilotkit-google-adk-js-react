"use client";
// Doc: generative-ui/components/from-a2ui "After" catalog (appUI acme/flights@1) and "After" provider, verbatim,
// with the chat of the Components and surfaces setup (step 3). The page never defines the `Airport` and
// `Arrow` components ("Your renderers stay as they are").
import { z } from "zod"; // ADDED: import for `z`, used by the catalog
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import
import "@copilotkit/react-core/v2/styles.css";
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";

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
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components-from-a2ui" /* CHANGED: doc "/api/copilotkit"; this page's own runtime (ADK JS agent) */ generativeUI={{ ui: appUI }}>
      <CopilotChat />
    </CopilotKitProvider>
  );
}
