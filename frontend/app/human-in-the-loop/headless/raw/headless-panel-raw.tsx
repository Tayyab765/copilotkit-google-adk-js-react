"use client"; // ADDED
// Doc: "Subscribe to the interrupt yourself": HeadlessInterruptPanelRaw, verbatim. It calls
// useHeadlessInterrupt ("the useHeadlessInterrupt hook from the snippet"), but the page never shows
// that snippet for ADK JS, so the identifier stays undefined here (doc defect, kept as published).
import { useAgent, useCopilotKit } from "@copilotkit/react-core/v2"; // ADDED: the snippet shows no imports
import { SLOTS } from "../headless-panel"; // ADDED: "SLOTS is the list from the previous sample"

// SLOTS is the list from the previous sample.
export function HeadlessInterruptPanelRaw() { // CHANGED: `export` added so the page can mount it
  const { copilotkit } = useCopilotKit();
  const { agent } = useAgent({ agentId: "interrupt-headless" });
  // @ts-expect-error ADDED: useHeadlessInterrupt is never defined or imported on the page
  const { pending, resolve } = useHeadlessInterrupt("interrupt-headless");

  const kickOff = (prompt: string) => {
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content: prompt });
    void copilotkit.runAgent({ agent });
  };

  if (pending) {
    return (
      <div>
        <p>Pick a slot for {pending.value.topic ?? "a call"}:</p>
        {SLOTS.map((s) => (
          <button key={s.iso} onClick={() => resolve({ chosen_time: s.iso, chosen_label: s.label })}>
            {s.label}
          </button>
        ))}
        <button onClick={() => resolve({ cancelled: true })}>Cancel</button>
      </div>
    );
  }

  return <button onClick={() => kickOff("Book a call with sales.")}>Book call</button>;
}
