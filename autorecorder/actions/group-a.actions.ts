/**
 * Page-specific takes for group A (config/pages-a.ts), keyed by page id. Pages not listed run the
 * standard prompt-and-reply take. Shared take helpers: ./adk-js.actions.ts.
 */
import { join } from 'node:path';
import { type PageActionHandler } from '../core/types';
import { glideClick } from '../core/glide-click';
import { sleep } from '../core/overlays/cursor';
import { checkpoint, mark } from '../core/timeline';
import {
  runAgentTriggerAction,
  runChatControlsAction,
  runHeadlessThreadsAction,
  runKeyboardSendAction,
  runThreadsDrawerAction,
  runVoiceMicAction,
} from './adk-js.actions';

/**
 * Multimodal: the page's own attach path (the chat's + button -> "Add attachments" -> pick a file),
 * the preview shows above the input, then the prompt is sent by keyboard and the reply awaited.
 */
const SAMPLE_IMAGE = 'frontend/public/demo-files/sample.png';
const multimodalTake: PageActionHandler = async (page, config, root, ctx) => {
  await page.locator('[data-testid="copilot-add-menu-button"]').first().waitFor({ state: 'visible', timeout: 60000 });
  await sleep(1500);
  mark('click', 'attach');
  await glideClick(page, page.locator('[data-testid="copilot-add-menu-button"]').first());
  await sleep(900);
  const chooser = page.waitForEvent('filechooser', { timeout: 15000 });
  await glideClick(page, page.getByRole('menuitem', { name: /add attachments/i }).first());
  const fc = await chooser;
  await fc.setFiles(join(root, SAMPLE_IMAGE));
  const chip = await page.locator('[data-testid="copilot-attachment-queue"] img').first()
    .waitFor({ state: 'visible', timeout: 15000 }).then(() => true).catch(() => false);
  void checkpoint('attach', 'attachment preview above the input', async () => (chip ? SAMPLE_IMAGE : null));
  if (!chip) {
    ctx.fail(`The attachment ${SAMPLE_IMAGE} never showed in the input.`);
    return;
  }
  await sleep(2500);
  await runKeyboardSendAction(page, config, root, ctx);
};

export const ACTIONS_A: Record<string, PageActionHandler> = {
  // Open, close, and feedback: open-state -> programmatic -> feedback routes, each feature clicked and checked.
  'chat-controls': runChatControlsAction,
  // Clicks the page's "Run agent" button (AgentTrigger), the reply shows in the chat below it.
  'programmatic-control': runAgentTriggerAction,
  // Spoken through the fake mic (fakeMicWav).
  voice: runVoiceMicAction,
  multimodal: multimodalTake,
  'prebuilt-components-copilot-threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  // The headless page's own textarea (no CopilotChat send button): type + Enter.
  'headless-ui': runKeyboardSendAction,
  slots: runKeyboardSendAction,
};
