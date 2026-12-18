"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/chat-controls ("Programmatically open or close the chat")
import { useCopilotChatConfiguration } from "@copilotkit/react-core/v2";
import {
  CopilotChatConfigurationProvider, // ADDED: the callout: "wrap the button and the chat in one <CopilotChatConfigurationProvider isModalDefaultOpen={false}>"
  CopilotSidebar, // ADDED: the chat the buttons open (the page's `defaultOpen` snippet below)
} from "@copilotkit/react-core/v2";

function OpenChatButton() {
  const config = useCopilotChatConfiguration();

  // setModalOpen is only present when a provider in the tree owns modal state
  // (the prebuilt CopilotPopup / CopilotSidebar create it for you).
  if (!config?.setModalOpen) return null;

  return (
    <button onClick={() => config.setModalOpen(true)}>
      Ask the assistant
    </button>
  );
}

// ADDED: the page's toggle is bare <button> JSX reading `config`; it is held in a component like OpenChatButton.
function ToggleChatButton() {
  const config = useCopilotChatConfiguration(); // ADDED
  if (!config?.setModalOpen) return null; // ADDED

  return (
<button onClick={() => config.setModalOpen(!config.isModalOpen)}>
  {config.isModalOpen ? "Close chat" : "Open chat"}
</button>
  );
}

// ADDED: the buttons sit outside the chat, so (per the page's callout) the buttons and the chat share
// one <CopilotChatConfigurationProvider isModalDefaultOpen={false}>.
export default function Page() {
  return (
    <CopilotChatConfigurationProvider isModalDefaultOpen={false}>
      <main style={{ padding: 24, display: "flex", gap: 12 }}>{/* ADDED: layout */}
        <OpenChatButton />
        <ToggleChatButton />
      </main>
<CopilotSidebar defaultOpen={false} />
    </CopilotChatConfigurationProvider>
  );
}
