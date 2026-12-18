"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/slots ("Tailwind Classes", page.tsx), verbatim.
// The page's own demo code (welcome screen, assistant message and disclaimer slots) is not shown
// ("Not available for ADK JS yet"). Other complete snippets: ./custom-components, ./tool-calls.
import { CopilotChat } from "@copilotkit/react-core/v2";

export function Chat() {
  return (
    <CopilotChat
      messageView="bg-gray-50 dark:bg-gray-900 p-4"
      input="border-2 border-blue-400 rounded-xl"
    />
  );
}

export default Chat; // ADDED: route export
