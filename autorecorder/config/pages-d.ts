/**
 * Group D pages of https://docs.copilotkit.ai/google-adk-js. Spread into PAGES in pages.config.ts.
 * Each page has its own runtime route (frontend/app/api/copilotkit-<id>/[[...slug]]/route.ts) with an ADK JS agent.
 */
import type { PageDefinition } from '../core/types';

const R = (id: string, endLine: number, startLine = 1) => ({
  filePath: `frontend/app/api/copilotkit-${id}/[[...slug]]/route.ts`, startLine, endLine,
});
const SLOW = { replyStartMs: 180000, replyStreamMs: 180000 };

export const PAGES_D: PageDefinition[] = [
  {
    id: 'components', name: 'Generative UI - Components and surfaces', videoName: 'Components',
    docPath: 'generative-ui/components', route: 'generative-ui/components',
    ideFile: 'frontend/app/generative-ui/components/providers.tsx', startLine: 3, endLine: 15,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/components/page.tsx', startLine: 1, endLine: 7 },
      R('components', 34),
    ],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    prompts: ['Compare the Starter, Team, and Enterprise plans in a table', 'Show a card with a bar chart of plan prices: Starter 10, Team 30, Enterprise 99, and a Buy button.'],
    timeouts: SLOW,
  },
  {
    id: 'components-surfaces', name: 'Generative UI - Components: Surfaces', videoName: 'ComponentsSurfaces',
    docPath: 'generative-ui/components/surfaces', route: 'generative-ui/components-sub/surfaces',
    ideFile: 'frontend/app/generative-ui/components-sub/surfaces/page.tsx', startLine: 15, endLine: 47,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/components-sub/catalogs/catalog.tsx', startLine: 1, endLine: 42 },
      R('components-surfaces', 34),
    ],
    prompt: 'Show two running shoes in the featured products area: AeroRun 79 dollars image https://picsum.photos/200, Trail 59 dollars image https://picsum.photos/201. No questions.',
    prompts: ['Show two running shoes in the featured products area: AeroRun 79 dollars image https://picsum.photos/200, Trail 59 dollars image https://picsum.photos/201. No questions.', 'Show two hiking boots in the featured products area: SummitPro 129 dollars image https://picsum.photos/202, RidgeLite 99 dollars image https://picsum.photos/203. No questions.'],
    timeouts: SLOW,
  },
  {
    id: 'components-catalogs', name: 'Generative UI - Components: Catalogs', videoName: 'ComponentsCatalogs',
    docPath: 'generative-ui/components/catalogs', route: 'generative-ui/components-sub/catalogs',
    ideFile: 'frontend/app/generative-ui/components-sub/catalogs/catalog.tsx', startLine: 1, endLine: 42,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/components-sub/catalogs/page.tsx', startLine: 1, endLine: 13 },
      R('components-catalogs', 34),
    ],
    prompt: 'Show me two running shoes as product cards in a grid.',
    prompts: ['Show me two running shoes as product cards in a grid.', 'Show me two hiking boots as product cards in a grid.'],
    timeouts: SLOW,
  },
  {
    id: 'components-standard-catalog', name: 'Generative UI - Components: Standard catalog', videoName: 'ComponentsStandardCatalog',
    docPath: 'generative-ui/components/standard-catalog', route: 'generative-ui/components-sub/standard-catalog',
    ideFile: 'frontend/app/generative-ui/components-sub/standard-catalog/page.tsx', startLine: 1, endLine: 20,
    extraTabs: [R('components-standard-catalog', 34)],
    prompt: 'Show a table of three plans, Starter 19 dollars 3 seats, Growth 49 dollars 10 seats, Business 99 dollars 25 seats, and a bar chart of the prices. No questions.',
    prompts: ['Show a table of three plans, Starter 19 dollars 3 seats, Growth 49 dollars 10 seats, Business 99 dollars 25 seats, and a bar chart of the prices. No questions.', 'Show a table of three plans, Basic 15 dollars 2 seats, Pro 45 dollars 8 seats, Premium 120 dollars 30 seats, and a bar chart of the prices. No questions.'],
    timeouts: SLOW,
  },
  {
    id: 'components-state-actions', name: 'Generative UI - Components: State and actions', videoName: 'ComponentsStateActions',
    docPath: 'generative-ui/components/state-and-actions', route: 'generative-ui/components-sub/state-and-actions',
    ideFile: 'frontend/app/generative-ui/components-sub/state-and-actions/catalog.tsx', startLine: 14, endLine: 53,
    extraTabs: [
      { filePath: 'frontend/app/generative-ui/components-sub/state-and-actions/page.tsx', startLine: 1, endLine: 45 },
      R('components-state-actions', 34),
    ],
    prompt: 'Show me product cards for productId shoe-1 named Runner and productId shoe-2 named Trail.',
    prompts: ['Show me product cards for productId shoe-1 named Runner and productId shoe-2 named Trail.', 'Show me product cards for productId boot-1 named Summit and productId boot-2 named Ridge.'],
    timeouts: SLOW,
  },
  {
    id: 'components-theming', name: 'Generative UI - Components: Theming', videoName: 'ComponentsTheming',
    docPath: 'generative-ui/components/theming', route: 'generative-ui/components-sub/theming',
    ideFile: 'frontend/app/generative-ui/components-sub/theming/page.tsx', startLine: 1, endLine: 24,
    extraTabs: [R('components-theming', 34)],
    prompt: 'Show me a card with a title, a short description and a primary button.',
    prompts: ['Show me a card with a title, a short description and a primary button.', 'Show me a card titled SummitPro boots with a short description and a Buy button.'],
    timeouts: SLOW,
  },
  {
    id: 'components-transports', name: 'Generative UI - Components: Transports', videoName: 'ComponentsTransports',
    docPath: 'generative-ui/components/transports', route: 'generative-ui/components-sub/transports',
    ideFile: 'frontend/app/api/copilotkit-components-transports/[[...slug]]/route.ts', startLine: 1, endLine: 31,
    extraTabs: [{ filePath: 'frontend/app/generative-ui/components-sub/transports/page.tsx', startLine: 1, endLine: 17 }],
    prompt: 'Show me a card with a seats slider and a price label.',
    prompts: ['Show me a card with a seats slider and a price label.', 'Show me a card with a storage slider and a monthly price label.'],
    timeouts: SLOW,
  },
  {
    id: 'components-markdown-mode', name: 'Generative UI - Components: Markdown mode', videoName: 'ComponentsMarkdownMode',
    docPath: 'generative-ui/components/markdown-mode', route: 'generative-ui/components-sub/markdown-mode',
    ideFile: 'frontend/app/generative-ui/components-sub/markdown-mode/page.tsx', startLine: 1, endLine: 14,
    extraTabs: [R('components-markdown-mode', 34)],
    prompt: 'Show me a card with a seats slider and a price label.',
    prompts: ['Show me a card with a seats slider and a price label.', 'Show me a card with a storage slider and a monthly price label.'],
    timeouts: SLOW,
  },
  {
    id: 'components-from-a2ui', name: 'Generative UI - Components: Adopt from A2UI', videoName: 'ComponentsFromA2ui',
    docPath: 'generative-ui/components/from-a2ui', route: 'generative-ui/components-sub/from-a2ui',
    ideFile: 'frontend/app/generative-ui/components-sub/from-a2ui/page.tsx', startLine: 1, endLine: 36,
    extraTabs: [R('components-from-a2ui', 31)],
    prompt: 'Render UI with two Airport components and an Arrow between them: SFO San Francisco, then JFK New York. No questions.',
    prompts: ['Render UI with two Airport components and an Arrow between them: SFO San Francisco, then JFK New York. No questions.', 'Render UI with two Airport components and an Arrow between them: LAX Los Angeles, then ORD Chicago. No questions.'],
    timeouts: SLOW,
  },
  {
    id: 'a2ui', name: 'Generative UI - A2UI', videoName: 'A2UI',
    docPath: 'generative-ui/a2ui', route: 'a2ui',
    ideFile: 'frontend/app/api/copilotkit-a2ui/[[...slug]]/route.ts', startLine: 1, endLine: 32,
    extraTabs: [{ filePath: 'frontend/app/a2ui/page.tsx', startLine: 1, endLine: 16 }],
    prompt: 'Show me 3 dinner reservation options for 2 people tonight as cards.',
    timeouts: SLOW,
  },
  {
    id: 'a2ui-dynamic', name: 'Generative UI - A2UI Dynamic Schema', videoName: 'A2UIDynamic',
    docPath: 'generative-ui/a2ui/dynamic-schema', route: 'a2ui-dynamic-schema',
    ideFile: 'frontend/app/a2ui-dynamic-schema/page.tsx', startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: 'frontend/app/a2ui-dynamic-schema/a2ui/catalog.ts', startLine: 1, endLine: 23 },
      R('a2ui-dynamic', 34),
    ],
    prompt: 'Show me my sales dashboard for this quarter.',
    timeouts: SLOW,
  },
  {
    id: 'a2ui-fixed', name: 'Generative UI - A2UI Fixed Schema', videoName: 'A2UIFixed',
    docPath: 'generative-ui/a2ui/fixed-schema', route: 'a2ui-fixed-schema',
    ideFile: 'frontend/app/a2ui-fixed-schema/page.tsx', startLine: 1, endLine: 20,
    extraTabs: [
      R('a2ui-fixed', 28),
      { filePath: 'frontend/app/a2ui-fixed-schema/_agent/agent.ts', startLine: 1, endLine: 42 },
    ],
    prompt: 'Find me a flight from SFO to JFK on United for $289',
    timeouts: SLOW,
  },
  {
    id: 'a2ui-styling', name: 'Generative UI - A2UI Styling', videoName: 'A2UIStyling',
    docPath: 'generative-ui/a2ui/styling', route: 'a2ui-styling',
    ideFile: 'frontend/a2ui/theme.css', startLine: 1, endLine: 30,
    extraTabs: [
      { filePath: 'frontend/app/a2ui-styling/layout.tsx', startLine: 1, endLine: 7 },
      R('a2ui-styling', 32),
    ],
    prompt: 'Show me 3 dinner reservation options for 2 people tonight as cards.',
    timeouts: SLOW,
  },
  {
    id: 'a2ui-advanced', name: 'Generative UI - A2UI Advanced (progress renderer)', videoName: 'A2UIAdvanced',
    docPath: 'generative-ui/a2ui/advanced', route: 'a2ui-advanced',
    ideFile: 'frontend/components/a2ui-progress.tsx', startLine: 1, endLine: 13,
    extraTabs: [
      { filePath: 'frontend/app/a2ui-advanced/page.tsx', startLine: 1, endLine: 17 },
      R('a2ui-advanced', 32),
    ],
    prompt: 'Show me a sales dashboard for this quarter as cards.',
    timeouts: SLOW,
  },
];
