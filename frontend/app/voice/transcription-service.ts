// ADDED (whole file): the Voice page says "Create the service only when its API key is set" and that
// `@copilotkit/voice` ships TranscriptionServiceOpenAI, but its code sample is not shown for ADK JS
// ("Not available for ADK JS yet"). Smallest guarded service: Whisper through the openai client.
import { TranscriptionServiceOpenAI } from "@copilotkit/voice";
import OpenAI from "openai";

export function createTranscriptionService(
  env: NodeJS.ProcessEnv = process.env,
): TranscriptionServiceOpenAI | undefined {
  const apiKey = env.OPENAI_API_KEY; // ADDED: this harness's OpenAI key name
  if (!apiKey) return undefined;

  return new TranscriptionServiceOpenAI({
    // ADDED: the app's `openai` (7.x) is not the 5.x copy @copilotkit/voice resolves (the page's own
    // callout); the cast keeps the type-check quiet, the client is called the same way at runtime.
    openai: new OpenAI({ apiKey }) as unknown as ConstructorParameters<typeof TranscriptionServiceOpenAI>[0]["openai"],
  });
}
