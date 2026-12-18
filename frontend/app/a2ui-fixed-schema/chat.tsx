// ADDED: the page shows no chat; the showcase a2ui-fixed-schema demo's Chat.
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useA2UIFixedSchemaSuggestions } from "./suggestions";

export function Chat() {
  useA2UIFixedSchemaSuggestions();
  return (
    <CopilotChat agentId="a2ui-fixed-schema" /* the doc runtime's agent id */ className="h-full rounded-2xl" />
  );
}
