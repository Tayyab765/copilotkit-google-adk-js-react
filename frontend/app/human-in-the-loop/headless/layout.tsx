"use client";
import { CopilotKit } from "@copilotkit/react-core/v2";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // CHANGED: this page's runtime (app/api/copilotkit-headless-interrupts); the page's route registers
    // its agent as "interrupt-headless" and its components pass that agentId.
    <CopilotKit runtimeUrl="/api/copilotkit-headless-interrupts" agent="interrupt-headless" useSingleEndpoint={false}>
      {children}
    </CopilotKit>
  );
}
