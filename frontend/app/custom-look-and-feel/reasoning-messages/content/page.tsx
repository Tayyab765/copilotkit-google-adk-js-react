"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/reasoning-messages ("Custom Content"), verbatim
import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: the snippet has no import

function CustomContent({
  isStreaming,
  hasContent,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  isStreaming?: boolean;
  hasContent?: boolean;
}) {
  if (!hasContent && !isStreaming) return null;

  return (
    <div className="px-4 pb-3 text-sm text-gray-500 font-mono" {...props}>
      {children}
      {isStreaming && <span className="animate-pulse ml-1">▊</span>}
    </div>
  );
}

export default function Page() { // ADDED: route export around the page's bare JSX
  return (
<CopilotChat
  messageView={{
    reasoningMessage: { contentView: CustomContent },
  }}
/>
  );
}
