// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-rendering (lib/parse-json-result.ts), verbatim.
export function parseJsonResult<T>(result: unknown): T {
  if (!result) return {} as T;

  try {
    return (typeof result === "string" ? JSON.parse(result) : result) as T;
  } catch {
    return {} as T;
  }
}
