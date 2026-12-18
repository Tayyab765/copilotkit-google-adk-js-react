/**
 * Page-specific takes for group B (config/pages-b.ts), keyed by page id. Pages not listed run the
 * standard prompt-and-reply take. Shared take helpers: ./adk-js.actions.ts.
 */
import { type PageActionHandler } from '../core/types';
import { runOpenGenUiAction, runPromptOrError } from './adk-js.actions';
import { dashboardTake } from './dashboard.actions';

export const ACTIONS_B: Record<string, PageActionHandler> = {
  // A rendered component / tool card is the answer, often with little or no assistant text.
  'tool-based': runPromptOrError,
  'tool-rendering': runPromptOrError,
  'state-rendering': runPromptOrError,
  // Answers are rendered UI (dashboard spec / hashbrown envelope), not plain assistant text.
  'json-render': dashboardTake,
  hashbrown: dashboardTake,
  // The Excalidraw widget (iframe) is the answer.
  'mcp-apps': runPromptOrError,
  'open-generative-ui': runOpenGenUiAction,
};
