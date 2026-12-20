// Doc: generative-ui/components/from-a2ui, "Runtime, after", verbatim. Kept here (a private folder, not served):
// it changes nothing ("a run that carries a catalog gets the render_ui tool and the guide"), and the page never
// defines `agents`. The page runs on the single Components and surfaces runtime, the quickstart's
// app/api/copilotkit, with agent genui-components (harness/agents-components.ts).
// Nothing: a run that carries a catalog gets the render_ui tool and the guide.
// To force or limit it: generativeUI: true, or generativeUI: { agents: ["shop"] }.
const runtime = new CopilotRuntime({ agents });
export {}; // HARNESS: makes this unserved fragment its own module
