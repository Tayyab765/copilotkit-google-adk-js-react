// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-based (bar-chart.tsx), schema verbatim.
import { z } from "zod";

export const barChartPropsSchema = z.object({
  title: z.string().describe("Chart title"),
  description: z.string().describe("Brief description or subtitle"),
  data: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
    }),
  ),
});
