"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/multimodal-attachments ("Quick start", page.tsx), verbatim
// inside the route wrapper. The page assumes "a working CopilotChat" and never registers "my-agent":
// this page's runtime (app/api/copilotkit-multimodal) registers it.
import { CopilotChat } from "@copilotkit/react-core/v2";
import { CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: provider for this page's runtime

export default function Page() { // ADDED: route export
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-multimodal" agent="my-agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime */}
      <div style={{ height: "100vh" }}>
<CopilotChat
  agentId="my-agent"
  attachments={{ enabled: true }} // [!code highlight]
/>
      </div>
    </CopilotKit>
  );
}
