// ADDED: the page says "use your own chat in place of the demo's Chat component" and shows neither.
// The demo's Chat (showcase declarative-gen-ui), with the agent id of this page's runtime.
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useDeclarativeGenUISuggestions } from "./suggestions";
import { useSalesAnalystContext } from "./sales-context";

export function Chat() {
  useDeclarativeGenUISuggestions();
  useSalesAnalystContext();
  return (
    <CopilotChat agentId="my_agent" /* CHANGED: demo "declarative-gen-ui" */ className="h-full rounded-2xl" />
  );
}
