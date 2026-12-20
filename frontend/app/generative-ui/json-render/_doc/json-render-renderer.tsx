// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/json-render ("Frontend" step 2,
// json-render-renderer.tsx (excerpt)), verbatim. The page never shows parseSpec or registry.tsx ("Copy catalog.ts
// and registry.tsx"), so neither is defined here.
"use client";

import { useMemo } from "react"; // ADDED: imports for package identifiers the excerpt uses
import {
  CopilotChatAssistantMessage,
  type CopilotChatAssistantMessageProps,
} from "@copilotkit/react-core/v2";
import { JSONUIProvider, Renderer } from "@json-render/react";
import { registry } from "./registry"; // ADDED: step 1 says to copy registry.tsx, which the page never shows

export function JsonRenderAssistantMessage(
  props: CopilotChatAssistantMessageProps,
) {
  const content =
    typeof props.message.content === "string" ? props.message.content : "";
  const spec = useMemo(() => parseSpec(content), [content]);

  if (!spec) return <CopilotChatAssistantMessage {...props} />;

  return (
    <JSONUIProvider registry={registry}>
      <Renderer
        spec={spec as unknown as Parameters<typeof Renderer>[0]["spec"]}
        registry={registry}
      />
    </JSONUIProvider>
  );
}
