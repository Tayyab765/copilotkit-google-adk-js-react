"use client";
// Doc: generative-ui/a2ui/advanced, "Pass it to the provider" src/app/page.tsx, verbatim except the CHANGED
// runtimeUrl. The provider passes no catalog, so the runtime enables A2UI (app/api/copilotkit-a2ui-advanced).

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { A2UIProgress } from "@/components/a2ui-progress";

export default function Page() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-a2ui-advanced" // CHANGED: doc "/api/copilotkit"
      a2ui={{ loadingComponent: A2UIProgress }}
    >
      <CopilotChat className="flex-1" />
    </CopilotKit>
  );
}
