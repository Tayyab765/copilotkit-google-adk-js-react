"use client"; // ADDED: Next.js route rendering client components
// Doc: https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/headless-ui
// ADDED (whole file): every code sample on the page is "Not available for ADK JS yet" (minimal example,
// message list, MessageList, per-role dispatch, tool-call composition, bubble chrome). This is the
// smallest headless chat built from the two hooks the page names for the minimal example:
// "useAgent({ agentId }): exposes the current conversation (messages, isRunning)" and
// "useCopilotKit(): returns the runtime handle you call runAgent({ agent }) on".
import { useState } from "react";
import { CopilotKit, useAgent, useCopilotKit } from "@copilotkit/react-core/v2";

function HeadlessChat() {
  const { agent } = useAgent({ agentId: "my_agent" });
  const { copilotkit } = useCopilotKit();
  const [text, setText] = useState("");

  const send = async () => {
    const content = text.trim();
    if (!content || agent.isRunning) return;
    setText("");
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content });
    await copilotkit.runAgent({ agent });
  };

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 24, display: "flex", flexDirection: "column", gap: 12, height: "100vh" }}>
      <h1 style={{ fontSize: 20, fontWeight: 600 }}>Headless chat</h1>
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
        {agent.messages
          .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content)
          .map((m) => (
            <div
              key={m.id}
              data-message-role={m.role}
              style={{
                alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                background: m.role === "user" ? "#2563eb" : "#f3f4f6",
                color: m.role === "user" ? "white" : "black",
                borderRadius: 12,
                padding: "8px 12px",
                maxWidth: "80%",
                whiteSpace: "pre-wrap",
              }}
            >
              {m.content as string}
            </div>
          ))}
        {agent.isRunning && <div style={{ color: "#6b7280" }}>Thinking...</div>}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
        style={{ display: "flex", gap: 8 }}
      >
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
          placeholder="Type a message"
          rows={2}
          style={{ flex: 1, border: "1px solid #d1d5db", borderRadius: 8, padding: 8 }}
        />
        <button type="submit" disabled={agent.isRunning} style={{ padding: "0 16px", borderRadius: 8, background: "#111827", color: "white" }}>
          Send
        </button>
      </form>
    </div>
  );
}

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-headless-ui" agent="my_agent" useSingleEndpoint={false}>{/* CHANGED: this page's runtime + the quickstart's agent id */}
      <HeadlessChat />
    </CopilotKit>
  );
}
