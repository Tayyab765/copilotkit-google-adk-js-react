// ADDED: route for https://docs.copilotkit.ai/google-adk-js/generative-ui/hashbrown (the page shows no page or
// provider). Step 1, "Wrap the chat in HashBrownDashboard", around the page's chat; the provider is this
// route's layout.tsx.
"use client";

import { HashBrownDashboard } from "./hashbrown-renderer";
import { Chat } from "./chat";

export default function HashbrownRoute() {
  return (
    <HashBrownDashboard>
      <div style={{ height: "100vh" }}>
        <Chat />
      </div>
    </HashBrownDashboard>
  );
}
