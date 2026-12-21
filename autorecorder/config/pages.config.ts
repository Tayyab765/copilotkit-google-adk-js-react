/**
 * One entry per tested doc page of https://docs.copilotkit.ai/google-adk-js, in the order the clips
 * are numbered. docUrl, demoUrl and the filename are derived from project.config.ts.
 * The quickstart is defined here; the other pages live in pages-a.ts to pages-d.ts.
 *
 * Every demo route is served from the root of the app (demoSuffix is ''): each doc page has its own route.
 *
 * Not registered: Intelligence, Backend and Deploy pages (out of scope, QA-RULES §9), "Build with
 * agents", the Learn / Other concept pages, and the Standard catalog's per-component reference pages.
 */
import { readFileSync } from 'node:fs';
import { definePages, type PageDefinition } from '../core/types';
import { PAGES_A } from './pages-a';
import { PAGES_B } from './pages-b';
import { PAGES_C } from './pages-c';
import { PAGES_D } from './pages-d';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {};

// Clips are numbered in docs sidebar order: the order of the pages in assignment.json.
const DOC_ORDER: string[] = JSON.parse(
  readFileSync(new URL('../../assignment.json', import.meta.url), 'utf8'),
).pages.map((p: { id: string }) => p.id);
const rank = (d: PageDefinition) => (DOC_ORDER.indexOf(d.id) + 1 || 999);

export const PAGES = definePages(([
  {
    id: 'quickstart', name: 'Quickstart', videoName: 'Quickstart',
    docPath: 'quickstart', route: 'quickstart', // HARNESS: the doc's app/page.tsx is app/quickstart/page.tsx; / is the harness landing page
    ideFile: 'frontend/app/api/copilotkit/[[...slug]]/route.ts', startLine: 1, endLine: 44,
    extraTabs: [
      { filePath: 'frontend/next.config.ts', startLine: 1, endLine: 22 },
      { filePath: 'frontend/app/providers.tsx', startLine: 1, endLine: 11 },
      { filePath: 'frontend/app/layout.tsx', startLine: 1, endLine: 18 },
      { filePath: 'frontend/app/quickstart/page.tsx', startLine: 1, endLine: 12 },
    ],
    prompt: 'Can you tell me a joke?',
  },
  ...PAGES_A,
  ...PAGES_B,
  ...PAGES_C,
  ...PAGES_D,
] as PageDefinition[]).sort((a, b) => rank(a) - rank(b)));
