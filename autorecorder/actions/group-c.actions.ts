/**
 * Page-specific takes for group C (config/pages-c.ts), keyed by page id. Pages not listed run the
 * standard prompt-and-reply take. Shared take helpers: ./adk-js.actions.ts.
 */
import { type PageActionHandler } from '../core/types';
import { runStandardAction } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { glideClick, glideTo } from '../core/glide-click';
import { checkpoint, mark, probeText } from '../core/timeline';
import { waitForUiOrRunEnd } from '../core/run-watch';
import { runKeyboardSendAction } from './adk-js.actions';

// A small step list, adapted from the AG2 harness's scripted() helper (adk-js.actions.ts does not export one).
type Step =
  | { prompt: string } // type into the always-visible chat (CopilotChat) and send
  | { send: string } // type and send only: the next step waits for UI that is not an assistant message
  | { standardPrompt: string } // the standard take (opens a sidebar chat when the page uses one)
  | { click: string; holdMs?: number } // visible text
  | { clickSel: string; holdMs?: number } // Playwright selector
  | { waitSel: string; why: string; timeoutMs?: number }
  | { waitText: string; timeoutMs?: number }
  | { holdMs: number };

function scripted(steps: Step[]): PageActionHandler {
  return async (page, config, root, ctx) => {
    for (const s of steps) {
      if ('prompt' in s) {
        await runKeyboardSendAction(page, { ...config, prompt: s.prompt }, root, ctx);
      } else if ('send' in s) {
        const input = page.locator('textarea:visible').first();
        await input.waitFor({ state: 'visible', timeout: 60000 });
        await sleep(2000);
        await glideClick(page, input);
        await sleep(300);
        await page.keyboard.type(s.send, { delay: 45 });
        await sleep(400);
        await page.keyboard.press('Enter');
      } else if ('standardPrompt' in s) {
        await runStandardAction(page, { ...config, prompt: s.standardPrompt }, root, ctx);
      } else if ('waitSel' in s) {
        const loc = page.locator(s.waitSel).first();
        const ok = await waitForUiOrRunEnd(page, loc, { timeoutMs: s.timeoutMs ?? 120000 })
          .then((r) => !!r.ui).catch(() => false);
        const shown = ok || (await loc.isVisible().catch(() => false));
        void checkpoint('ui', s.why, async () => (shown ? s.waitSel : null));
        if (!shown) { ctx.fail(`${s.why}: never appeared (${s.waitSel}).`); return; }
        await glideTo(page, loc, 2000);
      } else if ('clickSel' in s) {
        const el = page.locator(s.clickSel).first();
        await el.waitFor({ state: 'visible', timeout: 60000 });
        mark('click', s.clickSel);
        await glideClick(page, el);
        await sleep(s.holdMs ?? 1500);
      } else if ('click' in s) {
        const el = page.getByText(s.click, { exact: false }).first();
        await el.waitFor({ state: 'visible', timeout: 60000 });
        mark('click', s.click);
        await glideClick(page, el);
        await sleep(s.holdMs ?? 1500);
      } else if ('waitText' in s) {
        const text = s.waitText;
        const ok = await page.getByText(text, { exact: false }).first()
          .waitFor({ state: 'visible', timeout: s.timeoutMs ?? 120000 }).then(() => true).catch(() => false);
        void checkpoint('text', `"${text}" visible`, () => probeText(page.getByText(text, { exact: false })));
        if (!ok) { ctx.fail(`Expected "${text}" on screen; it never appeared.`); return; }
        await sleep(2500);
      } else {
        await sleep(s.holdMs);
      }
    }
  };
}

export const ACTIONS_C: Record<string, PageActionHandler> = {
  // Shared State: the UI writes preferences ("Make it playful"), then the agent writes notes (set_notes).
  'shared-state': scripted([
    { click: 'Make it playful', holdMs: 2000 },
    { prompt: 'Please remember that I love hiking and that my favourite colour is green.' },
    { waitSel: 'main li', why: 'The NotesPanel never listed a note written by set_notes', timeoutMs: 120000 },
    { holdMs: 6000 },
  ]),
  // Render agent state in your app: the canvas renders the initial state, the agent adds a task, the
  // UI marks one done (toggleItem), the agent names the done tasks.
  'rendering-in-app': scripted([
    { waitText: 'Project launch', timeoutMs: 30000 },
    { standardPrompt: 'Add a task called "Write the launch post".' },
    { waitText: 'Write the launch post', timeoutMs: 120000 },
    { clickSel: '[data-testid="toggle-prototype"]', holdMs: 2500 },
    { standardPrompt: 'Which tasks are done?' },
    { holdMs: 5000 },
  ]),
  // useHumanInTheLoop: the book_call card renders in the chat, a time is picked, the card says booked.
  'human-in-the-loop': scripted([
    { prompt: 'Please book a call with the sales team about pricing.' },
    { waitSel: 'button:has-text("Tue 3 PM")', why: 'The book_call card never rendered in the chat', timeoutMs: 120000 },
    { clickSel: 'button:has-text("Tue 3 PM")', holdMs: 2000 },
    { waitText: 'Call booked for', timeoutMs: 60000 },
    { holdMs: 8000 },
  ]),
  // useInterrupt (requestInputTool): MeetingPicker renders while the run waits, a slot resumes it.
  // The picker is not inside an assistant message, so the reply wait does not see it: `send`.
  'human-in-the-loop-interrupt': scripted([
    { send: 'Book a meeting with the design team.' },
    { waitSel: 'button:has-text("Wed 10 AM")', why: 'The useInterrupt MeetingPicker never rendered', timeoutMs: 120000 },
    { clickSel: 'button:has-text("Wed 10 AM")', holdMs: 2000 },
    { waitSel: '[data-testid="copilot-assistant-message"]:has-text("Wed 10 AM")', why: 'The agent never confirmed the picked slot', timeoutMs: 120000 },
    { holdMs: 8000 },
  ]),
  // Headless interrupts: no chat. "Book call" starts the run, the slot buttons replace it while the
  // agent waits, a slot resumes the run and the "Book call" button comes back.
  'headless-interrupts': scripted([
    { clickSel: 'button:has-text("Book call")', holdMs: 1000 },
    { waitSel: 'button:has-text("Tue 3 PM")', why: 'The headless interrupt slot buttons never appeared', timeoutMs: 120000 },
    { clickSel: 'button:has-text("Tue 3 PM")', holdMs: 2000 },
    { waitSel: 'button:has-text("Book call")', why: 'The run never resumed (Book call button did not come back)', timeoutMs: 120000 },
    { holdMs: 8000 },
  ]),
  // Governed actions (useHumanInTheLoop path): the approval card shows tool, reference and arguments;
  // Reject, and the agent says the email was not sent (the page's own "try it").
  'governed-actions': scripted([
    { prompt: 'Send an email to bob@example.com saying the invoice is paid.' },
    { waitSel: 'button:has-text("Approve and run")', why: 'The governed action approval card never rendered', timeoutMs: 120000 },
    { holdMs: 2500 },
    { clickSel: 'button:has-text("Reject")', holdMs: 2000 },
    { holdMs: 12000 },
  ]),
  // Sub-agents: the delegation log lists each sub-agent call as the supervisor delegates.
  subagents: scripted([
    { prompt: 'Write a short paragraph about why cats are great.' },
    { waitSel: 'main li', why: 'The delegation log never listed a sub-agent call', timeoutMs: 180000 },
    { holdMs: 10000 },
  ]),
};
