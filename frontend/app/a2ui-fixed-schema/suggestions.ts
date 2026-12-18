// ADDED: the ADK JS Fixed Schema page ("Not available for ADK JS yet") names this file but shows no code for it.
// Copied from the showcase a2ui-fixed-schema demo, as the same page shows it for other integrations.
import { useConfigureSuggestions } from "@copilotkit/react-core/v2";

export function useA2UIFixedSchemaSuggestions() {
  useConfigureSuggestions({
    suggestions: [
      {
        title: "Find SFO → JFK",
        message: "Find me a flight from SFO to JFK on United for $289.",
      },
    ],
    available: "always",
  });
}
