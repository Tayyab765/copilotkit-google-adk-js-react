/**
 * Page-specific takes for group D (config/pages-d.ts), keyed by page id. Pages not listed run the
 * standard prompt-and-reply take. Shared take helpers: ./adk-js.actions.ts.
 */
import { type PageActionHandler } from '../core/types';
import {
  runA2uiDynamicAction,
  runGenuiAction,
  runKeyboardSendAction,
  runPromptOrError,
} from './adk-js.actions';

export const ACTIONS_D: Record<string, PageActionHandler> = {
  components: runKeyboardSendAction,
  'components-surfaces': runKeyboardSendAction,
  'components-catalogs': runKeyboardSendAction,
  'components-standard-catalog': runKeyboardSendAction,
  'components-state-actions': runGenuiAction,
  'components-theming': runKeyboardSendAction,
  'components-transports': runKeyboardSendAction,
  'components-markdown-mode': runKeyboardSendAction,
  'components-from-a2ui': runKeyboardSendAction,
  a2ui: runA2uiDynamicAction,
  'a2ui-dynamic': runA2uiDynamicAction,
  'a2ui-fixed': runPromptOrError,
  'a2ui-styling': runA2uiDynamicAction,
  'a2ui-advanced': runA2uiDynamicAction,
};
