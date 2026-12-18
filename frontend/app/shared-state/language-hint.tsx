"use client";
// ADDED: the page's "Writing agent state" snippet is a fragment (no component, `agent` and
// `newLanguage` undefined, no imports). This wrapper gives it a component, `agent` from useAgent and
// `newLanguage` from a select; the five lines inside onChange are the doc's, verbatim.
import { useAgent, useCopilotKit } from "@copilotkit/react-core/v2"; // ADDED

export function LanguageHint() { // ADDED
  const { agent } = useAgent(); // ADDED
  const { copilotkit } = useCopilotKit();

  return ( // ADDED
    <select // ADDED
      data-testid="pref-language" // ADDED
      defaultValue="" // ADDED
      onChange={async (e) => { // ADDED
        const newLanguage = e.target.value; // ADDED
        agent.setState({ language: newLanguage });
        agent.addMessage({
          id: crypto.randomUUID(),
          role: "user",
          content: `the language has been updated to ${newLanguage}`,
        });
        await copilotkit.runAgent({ agent });
      }} // ADDED
    >
      <option value="" disabled>Language</option> {/* ADDED */}
      <option value="English">English</option> {/* ADDED */}
      <option value="Spanish">Spanish</option> {/* ADDED */}
    </select>
  ); // ADDED
} // ADDED
