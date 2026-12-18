"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/markdown ("Restyle individual HTML tags", page.tsx), verbatim.
import { CopilotChat } from "@copilotkit/react-core/v2";
import "./my-markdown.css"; // ADDED: the page's `my-link` / `my-heading` classes are never defined; a visible style for them

export function Chat() {
  return (
    <CopilotChat
      messageView={{
        assistantMessage: {
          markdownRenderer: {
            components: {
              a: ({ node, children, ...props }) => (
                <a {...props} className="my-link">
                  {children}
                </a>
              ),
              h2: ({ node, children, ...props }) => (
                <h2 {...props} className="my-heading">
                  {children}
                </h2>
              ),
            },
          },
        },
      }}
    />
  );
}

export default Chat; // ADDED: route export
