"use client";

import { useInterrupt } from "@copilotkit/react-core/v2";

export function ToolApproval() {
  useInterrupt({
    render: ({ interrupt, resolve }) => (
      <div>
        <p>Allow {String(interrupt?.metadata?.toolName ?? "this tool")} to run?</p>
        <button onClick={() => resolve({ approved: true })}>Approve</button>
        <button onClick={() => resolve({ approved: false })}>Reject</button>
      </div>
    ),
  });
  return null;
}
