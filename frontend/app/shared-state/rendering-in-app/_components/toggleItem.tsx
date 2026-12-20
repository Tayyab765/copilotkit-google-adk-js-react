// Doc: "Writing back from the main view" snippet, verbatim. A bare function: `agent` is never defined
// and the page never shows where toggleItem is called. Kept as published and not mounted (doc defect).
function toggleItem(id: string) {
  agent.setState({
    ...agent.state,
    items: (agent.state?.items ?? []).map((it) =>
      it.id === id ? { ...it, done: !it.done } : it,
    ),
  });
}
