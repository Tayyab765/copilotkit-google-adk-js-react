"use client";

import { z } from "zod";
import { useFrontendTool } from "@copilotkit/react-core/v2";
import { CopilotChat, useComponent } from "@copilotkit/react-core/v2"; // ADDED: the page never shows the useComponent call or a chat
import { BarChart, barChartPropsSchema } from "./bar-chart"; // ADDED: import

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

// ADDED: "Pass the schema and your component to useComponent:" is followed by no code on the ADK JS page.
// The call below uses the name the page's callout suggests (render_bar_chart).
function BarChartTool() {
  useComponent({
    name: "render_bar_chart",
    description: "Display a bar chart with labeled numeric values.",
    parameters: barChartPropsSchema,
    render: BarChart,
  });
  return null;
}

// ADDED: a page that mounts the tools and a chat ("Render <BackgroundTool /> anywhere inside your
// CopilotKit provider"); the provider is this route's layout.tsx.
export default function ToolBasedPage() {
  return (
    <div style={{ height: "100vh" }}>
      <BackgroundTool />
      <BarChartTool />
      <CopilotChat className="h-full" />
    </div>
  );
}
