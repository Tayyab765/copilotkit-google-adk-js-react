"use client";

import { z } from "zod";
import { useFrontendTool } from "@copilotkit/react-core/v2";
import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: import for the chat below

// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-based, step "Register the tool in the
// browser" (app/page.tsx), verbatim.
export function BackgroundTool() {
  useFrontendTool({
    name: "change_background",
    description: "Change the page background.",
    parameters: z.object({
      background: z.string().describe("A CSS background value, such as a gradient."),
    }),
    handler: async ({ background }) => {
      document.body.style.background = background;
      return { status: "success" };
    },
  });
  return null;
}

// ADDED: "Render <BackgroundTool /> anywhere inside your CopilotKit provider" (the provider is this route's
// layout.tsx), next to a chat to talk to the agent. The page's useComponent / BarChart code is not shown on the
// ADK JS page ("Pass the schema and your component to useComponent:" is followed by no code), so it is not here.
export default function ToolBasedPage() {
  return (
    <>
      <BackgroundTool />
      <CopilotChat />
    </>
  );
}
