"use client";
// Doc: generative-ui/a2ui/fixed-schema, step 5 "Pass the catalog to the provider", app/page.tsx, verbatim
// except the CHANGED / ADDED lines. The page never shows ./a2ui/catalog: the one here is a dummy (FINDINGS.md #25).
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: import
import { catalog } from "./a2ui/catalog";

export default function Page() { // ADDED: mounts the snippet
  const children = <CopilotChat />; // ADDED: the chat of step 7 ("Send ... in the chat")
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
