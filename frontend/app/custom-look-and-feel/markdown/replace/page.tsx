"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/markdown ("Replace the renderer", page.tsx), verbatim.
import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: the snippet has no import

const PlainText = ({ content }: { content: string }) => (
  <pre className="whitespace-pre-wrap">{content}</pre>
);

export default function Page() { // ADDED: route export
  return (
<CopilotChat
  messageView={{ assistantMessage: { markdownRenderer: PlainText } }}
/>
  );
}
