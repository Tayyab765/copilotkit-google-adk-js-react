/**
 * Group C pages (shared state, human in the loop, WebMCP, sub-agents) of
 * https://docs.copilotkit.ai/google-adk-js. Spread into PAGES in pages.config.ts.
 * Each page runs on its own runtime route: frontend/app/api/copilotkit-<page-id>/[[...slug]]/route.ts
 * (WebMCP uses the quickstart runtime). Page-specific takes: actions/group-c.actions.ts.
 */
import { type PageDefinition } from '../core/types';

const rt = (id: string, startLine: number, endLine: number) => ({
  filePath: `frontend/app/api/copilotkit-${id}/[[...slug]]/route.ts`, startLine, endLine,
});
const f = (filePath: string, startLine: number, endLine: number) => ({ filePath: `frontend/app/${filePath}`, startLine, endLine });

export const PAGES_C: PageDefinition[] = [
  {
    id: 'shared-state', name: 'Shared State', videoName: 'SharedState',
    docPath: 'shared-state', route: 'shared-state',
    ideFile: 'frontend/app/api/copilotkit-shared-state/[[...slug]]/route.ts', startLine: 11, endLine: 34,
    extraTabs: [
      f('shared-state/notes-panel.tsx', 1, 25),
      f('shared-state/language-hint.tsx', 1, 31),
      f('shared-state/page.tsx', 1, 24),
    ],
    prompt: 'Please remember that I love hiking and that my favourite colour is green.',
  },
  {
    id: 'rendering-in-app', name: 'Shared State - Render agent state in your app', videoName: 'RenderingInApp',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app',
    ideFile: 'frontend/app/shared-state/rendering-in-app/_components/Canvas.tsx', startLine: 2, endLine: 53,
    extraTabs: [
      f('shared-state/rendering-in-app/page.tsx', 1, 17),
      f('shared-state/rendering-in-app/_components/ToggleItems.tsx', 1, 31),
      rt('rendering-in-app', 1, 70),
    ],
    prompt: 'Add a task called "Write the launch post".',
    prompts: ['Add a task called "Write the launch post".', 'Which tasks are done?'], // toggle click in between (ACTIONS_C)
  },
  {
    id: 'state-streaming', name: 'Shared State - State Streaming', videoName: 'StateStreaming',
    docPath: 'shared-state/streaming', route: 'shared-state/streaming',
    ideFile: 'frontend/app/shared-state/streaming/page.tsx', startLine: 1, endLine: 26,
    extraTabs: [rt('state-streaming', 1, 64), f('shared-state/streaming/layout.tsx', 1, 11)],
    prompt: 'Write a short poem about the sea.',
  },
  {
    id: 'agent-readonly', name: 'Shared State - Agent Read-Only Context', videoName: 'AgentReadonly',
    docPath: 'shared-state/agent-readonly', route: 'shared-state/agent-readonly',
    ideFile: 'frontend/app/api/copilotkit-agent-readonly/[[...slug]]/route.ts', startLine: 11, endLine: 29,
    extraTabs: [f('shared-state/agent-readonly/page.tsx', 1, 21), f('shared-state/agent-readonly/layout.tsx', 1, 11)],
    prompt: 'What is my name?',
  },
  {
    id: 'human-in-the-loop', name: 'Human in the Loop - useHumanInTheLoop', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'human-in-the-loop',
    ideFile: 'frontend/app/human-in-the-loop/book-call-tool.tsx', startLine: 1, endLine: 38,
    extraTabs: [f('human-in-the-loop/page.tsx', 1, 18), rt('human-in-the-loop', 13, 19)],
    prompt: 'Please book a call with the sales team about pricing.',
    timeouts: { replyStartMs: 120000 },
  },
  {
    id: 'human-in-the-loop-interrupt', name: 'Human in the Loop - Pausing the Agent for Input (useInterrupt)', videoName: 'HumanInTheLoopInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: 'human-in-the-loop/useInterrupt',
    ideFile: 'frontend/app/human-in-the-loop/useInterrupt/meeting-picker.tsx', startLine: 1, endLine: 28,
    extraTabs: [
      rt('human-in-the-loop-interrupt', 13, 24),
      f('human-in-the-loop/useInterrupt/page.tsx', 1, 18),
      f('human-in-the-loop/useInterrupt/confirm/tool-approval.tsx', 1, 16),
      rt('human-in-the-loop-confirm', 11, 29),
    ],
    prompt: 'Book a meeting with the design team.',
    timeouts: { replyStartMs: 120000 },
  },
  {
    id: 'headless-interrupts', name: 'Human in the Loop - Headless Interrupts', videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: 'human-in-the-loop/headless',
    ideFile: 'frontend/app/human-in-the-loop/headless/headless-panel.tsx', startLine: 1, endLine: 40,
    extraTabs: [
      rt('headless-interrupts', 1, 37),
      f('human-in-the-loop/headless/layout.tsx', 1, 12),
      f('human-in-the-loop/headless/page.tsx', 1, 13),
    ],
    prompt: 'Book a call with sales.', // sent by the panel's own "Book call" button (ACTIONS_C), no chat
  },
  {
    id: 'governed-actions', name: 'Human in the Loop - Governed Action Approval UI', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 1, endLine: 173,
    extraTabs: [f('human-in-the-loop/governed-actions/page.tsx', 1, 18), rt('governed-actions', 1, 63)],
    prompt: 'Send an email to bob@example.com saying the invoice is paid.',
    timeouts: { replyStartMs: 120000 },
  },
  {
    id: 'webmcp', name: 'Browser Agents - WebMCP', videoName: 'WebMcp',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 21,
    extraTabs: [f('webmcp/page.tsx', 1, 20), f('webmcp/core-only/webmcp.ts', 1, 24)],
    prompt: 'Which of my orders are shipped?',
  },
  {
    id: 'subagents', name: 'Multi-Agent - Sub-Agents', videoName: 'Subagents',
    docPath: 'multi-agent/subagents', route: 'multi-agent/subagents',
    ideFile: 'frontend/app/api/copilotkit-subagents/[[...slug]]/route.ts', startLine: 11, endLine: 62,
    extraTabs: [f('multi-agent/subagents/delegation-log.tsx', 1, 23), f('multi-agent/subagents/page.tsx', 1, 18)],
    prompt: 'Write a short paragraph about why cats are great.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
