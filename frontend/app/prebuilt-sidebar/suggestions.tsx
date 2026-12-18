// ADDED: "`<MainContent />` and `<Suggestions />` are demo components" the page never shows. Stand-in.
"use client";

import { useConfigureSuggestions } from "@copilotkit/react-core/v2";

export function Suggestions() {
  useConfigureSuggestions({
    suggestions: [
      { title: "Say hi", message: "Say hi!" },
      { title: "Fun fact", message: "Give me a fun fact." },
    ],
    available: "always",
  });
  return null;
}
