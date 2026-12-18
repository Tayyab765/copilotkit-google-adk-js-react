/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take.
 * Google ADK (JavaScript) + React. Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import { SCRIPTED } from './adk-js.actions';

import { ACTIONS_A } from './group-a.actions';
import { ACTIONS_B } from './group-b.actions';
import { ACTIONS_C } from './group-c.actions';
import { ACTIONS_D } from './group-d.actions';
/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  ...ACTIONS_A,
  ...ACTIONS_B,
  ...ACTIONS_C,
  ...ACTIONS_D,
  // Scripted takes override the entries above.
  ...SCRIPTED,
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  if (!config.docOnly) await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
