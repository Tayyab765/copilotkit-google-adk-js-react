// Doc: https://docs.copilotkit.ai/google-adk-js/generative-ui/hashbrown (hashbrown-renderer.tsx (excerpt)), verbatim.
// The page shows only these three lines: never the component around them, the UI kit, HashBrownDashboard or
// HashBrownRenderMessage, so none of them is defined here.
import { useJsonParser } from "@hashbrownai/react"; // ADDED: import for the package identifier the excerpt uses

const { value } = useJsonParser(content, kit.schema);
if (!value) return null;
return <div>{kit.render(value)}</div>;
