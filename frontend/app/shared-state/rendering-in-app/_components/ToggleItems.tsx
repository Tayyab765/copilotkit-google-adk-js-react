"use client";
// ADDED: "Writing back from the main view" gives toggleItem as a bare function (no component, `agent`
// undefined), and "Try it" says to "mark an item done with toggleItem" without showing where it is
// called. This wrapper gets `agent` from useAgent and calls the doc's toggleItem (verbatim) per item.
import { useAgent } from "@copilotkit/react-core/v2"; // ADDED

type Item = { id: string; label: string; done: boolean }; // ADDED

export function ToggleItems() { // ADDED
  const { agent } = useAgent(); // ADDED
  const items = ((agent.state?.items ?? []) as Item[]); // ADDED

  function toggleItem(id: string) {
    agent.setState({
      ...agent.state,
      items: (agent.state?.items ?? []).map((it) =>
        it.id === id ? { ...it, done: !it.done } : it,
      ),
    });
  }

  return ( // ADDED
    <div> {/* ADDED */}
      {items.map((it) => ( // ADDED
        <button key={it.id} data-testid={`toggle-${it.id}`} onClick={() => toggleItem(it.id)}> {/* ADDED */}
          {it.done ? "Undo" : "Mark done"}: {it.label} {/* ADDED */}
        </button> // ADDED
      ))} {/* ADDED */}
    </div> // ADDED
  ); // ADDED
} // ADDED
