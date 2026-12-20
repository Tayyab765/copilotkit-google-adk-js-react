"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/prebuilt-components/chat-controls ("Programmatically open or close the chat")
import { useCopilotChatConfiguration } from "@copilotkit/react-core/v2";
import {
  CopilotChatConfigurationProvider, // ADDED: import for the callout's <CopilotChatConfigurationProvider>
  CopilotSidebar, // ADDED: import for the page's `<CopilotSidebar defaultOpen={false} />` snippet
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

// ADDED: the page's toggle is bare <button> JSX reading `config` ("To toggle, read config.isModalOpen
// and flip it"); held in a component that reads `config` the way OpenChatButton does.
function ToggleChatButton() {
  const config = useCopilotChatConfiguration(); // ADDED

  return (
<button onClick={() => config.setModalOpen(!config.isModalOpen)}>
  {config.isModalOpen ? "Close chat" : "Open chat"}
</button>
  );
}

// ADDED: the callout: "To open the chat from a button outside it, ... wrap the button and the chat in one
// <CopilotChatConfigurationProvider isModalDefaultOpen={false}>".
export default function Page() {
  return (
    <CopilotChatConfigurationProvider isModalDefaultOpen={false}>
      <OpenChatButton />
      <ToggleChatButton />
<CopilotSidebar defaultOpen={false} />
    </CopilotChatConfigurationProvider>
  );
}
