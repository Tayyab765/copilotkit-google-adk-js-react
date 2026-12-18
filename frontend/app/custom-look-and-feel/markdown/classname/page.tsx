"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/markdown ("Restyle the whole markdown block", page.tsx), verbatim.
import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: the snippet is bare JSX with no import

export default function Page() { // ADDED: route export
  return (
<CopilotChat
  messageView={{
    assistantMessage: { markdownRenderer: "text-sm leading-7" },
  }}
/>
  );
}
