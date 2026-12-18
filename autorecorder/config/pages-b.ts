/**
 * Group B pages (generative UI) of https://docs.copilotkit.ai/google-adk-js. Spread into PAGES in pages.config.ts.
 * Each page has its own runtime route (frontend/app/api/copilotkit-<page-id>) and a route under
 * frontend/app/generative-ui/.
 */
import { type PageDefinition } from '../core/types';

export const PAGES_B: PageDefinition[] = [
  {
    id: 'tool-based', name: 'Generative UI - Components as Tools', videoName: 'ToolBased',
    docPath: 'generative-ui/tool-based', route: 'generative-ui/tool-based',
    ideFile: 'frontend/app/generative-ui/tool-based/page.tsx', startLine: 1, endLine: 47,
    extraTabs: [
      { filePath: 'frontend/app/api/copilotkit-tool-based/[[...slug]]/route.ts', startLine: 11, endLine: 17 },
      { filePath: 'frontend/app/generative-ui/tool-based/bar-chart.tsx', startLine: 1, endLine: 14 },
    ],
    prompt: 'Show me a bar chart of quarterly sales: Q1 120, Q2 150, Q3 170, Q4 210.',
  },
  {
    id: 'tool-rendering', name: 'Generative UI - Tool Call Rendering', videoName: 'ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: 'generative-ui/tool-rendering/app',
    ideFile: 'frontend/app/generative-ui/tool-rendering/app/tool-renderers.tsx', startLine: 1, endLine: 69,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/tool-rendering/app/page.tsx', startLine: 1, endLine: 15 },
      { filePath: 'frontend/app/generative-ui/tool-rendering/components/weather-card.tsx', startLine: 1, endLine: 46 },
      { filePath: 'frontend/app/api/copilotkit-tool-rendering/[[...slug]]/route.ts', startLine: 12, endLine: 32 },
    ],
    prompt: "What's the weather in San Francisco?",
  },
  {
    id: 'state-rendering', name: 'Generative UI - State Rendering', videoName: 'StateRendering',
    docPath: 'generative-ui/state-rendering', route: 'generative-ui/state-rendering',
    ideFile: 'frontend/app/generative-ui/state-rendering/notes-panel.tsx', startLine: 1, endLine: 27,
    extraTabs: [
      { filePath: 'frontend/app/api/copilotkit-state-rendering/[[...slug]]/route.ts', startLine: 13, endLine: 33 },
      { filePath: 'frontend/app/generative-ui/state-rendering/page.tsx', startLine: 1, endLine: 19 },
    ],
    prompt: 'Remember that I need to buy milk and call the dentist on Friday.',
  },
  {
    id: 'json-render', name: 'Generative UI - JSON Render', videoName: 'JsonRender',
    docPath: 'generative-ui/json-render', route: 'generative-ui/json-render',
    ideFile: 'frontend/app/generative-ui/json-render/json-render-renderer.tsx', startLine: 1, endLine: 30,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/json-render/chat.tsx', startLine: 1, endLine: 21 },
      { filePath: 'frontend/app/generative-ui/json-render/catalog.ts', startLine: 1, endLine: 22 },
      { filePath: 'frontend/app/generative-ui/json-render/registry.tsx', startLine: 1, endLine: 40 },
      { filePath: 'frontend/app/api/copilotkit-json-render/[[...slug]]/route.ts', startLine: 12, endLine: 27 },
    ],
    prompt: 'Show me a revenue dashboard with total revenue and revenue by region.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'hashbrown', name: 'Generative UI - Hashbrown', videoName: 'Hashbrown',
    docPath: 'generative-ui/hashbrown', route: 'generative-ui/hashbrown',
    ideFile: 'frontend/app/generative-ui/hashbrown/chat.tsx', startLine: 1, endLine: 21,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/hashbrown/hashbrown-renderer.tsx', startLine: 96, endLine: 113 },
      { filePath: 'frontend/app/generative-ui/hashbrown/page.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/api/copilotkit-hashbrown/[[...slug]]/route.ts', startLine: 12, endLine: 31 },
    ],
    prompt: 'Show me a sales dashboard with total revenue, revenue by segment and two open deals.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'mcp-apps', name: 'Generative UI - MCP Apps', videoName: 'McpApps',
    docPath: 'generative-ui/mcp-apps', route: 'generative-ui/mcp-apps',
    ideFile: 'frontend/app/api/copilotkit-mcp-apps/[[...slug]]/route.ts', startLine: 1, endLine: 44,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/mcp-apps/page.tsx', startLine: 1, endLine: 14 },
      { filePath: 'frontend/app/generative-ui/mcp-apps/layout.tsx', startLine: 1, endLine: 13 },
    ],
    prompt: 'Use Excalidraw to draw a simple flowchart with three steps.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'open-generative-ui', name: 'Generative UI - Open Generative UI', videoName: 'OpenGenUi',
    docPath: 'generative-ui/open-generative-ui', route: 'generative-ui/open-generative-ui',
    ideFile: 'frontend/app/api/copilotkit-open-generative-ui/[[...slug]]/route.ts', startLine: 1, endLine: 48,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/open-generative-ui/sandbox-functions.ts', startLine: 1, endLine: 16 },
      { filePath: 'frontend/app/generative-ui/open-generative-ui/layout.tsx', startLine: 1, endLine: 20 },
      { filePath: 'frontend/app/generative-ui/open-generative-ui/page.tsx', startLine: 1, endLine: 14 },
    ],
    prompt: 'Build me a simple greeting card.',
    timeouts: { replyStartMs: 300000, replyStreamMs: 300000 },
  },
];
