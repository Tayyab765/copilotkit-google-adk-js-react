// Doc: "Writing agent state" snippet, verbatim. It is a fragment: no component, no imports, `agent`
// and `newLanguage` are never defined, and `await` sits outside any async function. Kept as published
// and not mounted (doc defect).
const { copilotkit } = useCopilotKit();

agent.setState({ language: newLanguage });
agent.addMessage({
  id: crypto.randomUUID(),
  role: "user",
  content: `the language has been updated to ${newLanguage}`,
});
await copilotkit.runAgent({ agent });
