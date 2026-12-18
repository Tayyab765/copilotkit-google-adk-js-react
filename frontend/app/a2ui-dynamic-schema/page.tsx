"use client";
// Doc: generative-ui/a2ui/dynamic-schema, step 4 "Pass the catalog to the provider": "A single prop
// (`a2ui={{ catalog }}`) is all the frontend needs". The ADK JS page shows no code for this step.
// ADDED: this page (the showcase declarative-gen-ui page), pointed at this page's runtime (CHANGED).
import React from "react";
import { CopilotKit } from "@copilotkit/react-core/v2";
import { myCatalog } from "./a2ui/catalog";
import { Chat } from "./chat";

export default function DeclarativeGenUIDemo() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-a2ui-dynamic" // CHANGED: own runtime route
      agent="my_agent" // CHANGED: the page names no agent; the quickstart's id
      a2ui={{ catalog: myCatalog }}
    >
      <div className="flex justify-center items-center h-screen w-full">
        <div className="h-full w-full max-w-4xl">
          <Chat />
        </div>
      </div>
    </CopilotKit>
  );
}
