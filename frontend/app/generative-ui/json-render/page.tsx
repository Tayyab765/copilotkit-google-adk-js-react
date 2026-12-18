// ADDED: route for https://docs.copilotkit.ai/google-adk-js/generative-ui/json-render (the page shows no page or
// provider). The page's chat, full height; the provider is this route's layout.tsx.
"use client";

import { Chat } from "./chat";

export default function JsonRenderRoute() {
  return (
    <div style={{ height: "100vh" }}>
      <Chat />
    </div>
  );
}
