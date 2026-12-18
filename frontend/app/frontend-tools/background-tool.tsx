// Doc: https://docs.copilotkit.ai/google-adk-js/frontend-tools ("Register the tool in the browser"),
// verbatim. CHANGED: the doc titles this file app/page.tsx; a Next.js page must default-export a page,
// so the snippet lives here and this route's page.tsx renders it.
"use client";

import { z } from "zod";
import { useFrontendTool } from "@copilotkit/react-core/v2";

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
