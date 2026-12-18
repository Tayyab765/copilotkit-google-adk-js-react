"use client";
// Doc: generative-ui/a2ui/fixed-schema, step 5 "Pass the catalog to the provider", app/page.tsx, verbatim
// except the CHANGED lines.
// ADDED: the component, the CopilotKit import and the chat around the snippet (the page shows only the provider).
import { CopilotKit } from "@copilotkit/react-core/v2"; // ADDED
import { catalog } from "./a2ui/catalog";
import { Chat } from "./chat"; // ADDED

export default function Page() { // ADDED
  const children = <div style={{ height: "100vh" }}><Chat /></div>; // ADDED
  return ( // ADDED
<CopilotKit
  runtimeUrl="/api/copilotkit-a2ui-fixed" // CHANGED: doc "/api/copilotkit"
  agent="a2ui-fixed-schema" // CHANGED: the doc runtime's agent id (the provider snippet names none)
  a2ui={{ catalog }}
>
  {children}
</CopilotKit>
  ); // ADDED
} // ADDED
