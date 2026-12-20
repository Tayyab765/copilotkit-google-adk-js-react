"use client";
// Doc: generative-ui/a2ui. The recommended setup (`a2ui={{ catalog: myCatalog }}`) needs `myCatalog`, which the
// page sends to Dynamic Schema, where no code is shown for ADK JS. This route uses the page's second setup,
// "Enable on the runtime without a catalog" (app/api/copilotkit-a2ui/[[...slug]]/route.ts), which needs no
// frontend change: the quickstart's provider and chat.
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-a2ui" /* CHANGED: doc "/api/copilotkit" */>
      <CopilotChat />
    </CopilotKit>
  );
}
