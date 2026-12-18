// ADDED (whole file): the Voice page describes this route ("Create the route file
// app/api/copilotkit-voice/[[...slug]]/route.ts ... create a CopilotRuntime with a transcriptionService.
// Serve it with createCopilotRuntimeHandler ... Set basePath to /api/copilotkit-voice") but shows no code
// for ADK JS. The quickstart runtime plus `transcriptionService`, as the page's three steps say.
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";
import { createTranscriptionService } from "../../../voice/transcription-service";

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: "Be helpful and fun!",
});

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new ADKJSAgent({
      appName: "demo_app",
      agent,
      sessionService: new InMemorySessionService(),
      userId: "demo_user",
    }),
  },
  transcriptionService: createTranscriptionService(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-voice",
});

export const GET = handler;
export const POST = handler;
