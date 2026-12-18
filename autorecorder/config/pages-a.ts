/**
 * Group A pages (prebuilt components, look and feel, chat controls, threads, frontend tools) of
 * https://docs.copilotkit.ai/google-adk-js. Spread into PAGES in pages.config.ts.
 * Each page runs on its own runtime route: frontend/app/api/copilotkit-<page-id>/[[...slug]]/route.ts.
 */
import { type PageDefinition } from '../core/types';

const rt = (id: string, endLine = 46) => ({ filePath: `frontend/app/api/copilotkit-${id}/[[...slug]]/route.ts`, startLine: 1, endLine });

export const PAGES_A: PageDefinition[] = [
  {
    id: 'prebuilt-chat', name: 'Prebuilt Components - Chat', videoName: 'PrebuiltChat',
    docPath: 'prebuilt-components/chat', route: 'agentic-chat',
    ideFile: 'frontend/app/agentic-chat/page.tsx', startLine: 1, endLine: 26,
    extraTabs: [{ filePath: 'frontend/app/agentic-chat/suggestions.ts', startLine: 1, endLine: 16 }, rt('prebuilt-chat')],
    prompt: 'Tell me a joke about developers.',
  },
  {
    id: 'prebuilt-sidebar', name: 'Prebuilt Components - Sidebar', videoName: 'PrebuiltSidebar',
    docPath: 'prebuilt-components/sidebar', route: 'prebuilt-sidebar',
    ideFile: 'frontend/app/prebuilt-sidebar/page.tsx', startLine: 1, endLine: 19,
    extraTabs: [{ filePath: 'frontend/app/prebuilt-sidebar/main-content.tsx', startLine: 1, endLine: 15 }, rt('prebuilt-sidebar')],
    prompt: 'Say hi!',
  },
  {
    id: 'prebuilt-popup', name: 'Prebuilt Components - Popup', videoName: 'PrebuiltPopup',
    docPath: 'prebuilt-components/popup', route: 'prebuilt-popup',
    ideFile: 'frontend/app/prebuilt-popup/page.tsx', startLine: 1, endLine: 24,
    extraTabs: [{ filePath: 'frontend/app/prebuilt-popup/main-content.tsx', startLine: 1, endLine: 15 }, rt('prebuilt-popup')],
    prompt: 'Say hi from the popup!',
  },
  {
    id: 'chat-controls', name: 'Prebuilt Components - Chat Controls', videoName: 'ChatControls',
    // Doc order: open-state (the take starts here), then programmatic and feedback (runChatControlsAction).
    docPath: 'prebuilt-components/chat-controls', route: 'prebuilt-components/chat-controls/open-state',
    ideFile: 'frontend/app/prebuilt-components/chat-controls/open-state/page.tsx', startLine: 1, endLine: 20,
    extraTabs: [
      { filePath: 'frontend/app/prebuilt-components/chat-controls/programmatic/page.tsx', startLine: 1, endLine: 47 },
      { filePath: 'frontend/app/prebuilt-components/chat-controls/feedback/page.tsx', startLine: 1, endLine: 32 },
      { filePath: 'frontend/app/prebuilt-components/chat-controls/layout.tsx', startLine: 1, endLine: 11 },
    ],
    prompt: 'Give me a link to the React docs and a short heading.', // feedback route: the reply the thumbs rate
  },
  {
    id: 'programmatic-control', name: 'Programmatic Control', videoName: 'ProgrammaticControl',
    docPath: 'programmatic-control', route: 'programmatic-control',
    ideFile: 'frontend/app/programmatic-control/agent-trigger.tsx', startLine: 1, endLine: 39,
    extraTabs: [rt('programmatic-control', 38), { filePath: 'frontend/app/programmatic-control/page.tsx', startLine: 1, endLine: 19 }],
    prompt: 'Summarize the latest sales data', // the button's own message (runAgentTriggerAction clicks "Run agent")
  },
  {
    id: 'css', name: 'Custom Look and Feel - CSS', videoName: 'CSS',
    docPath: 'custom-look-and-feel/css', route: 'chat-customization-css',
    ideFile: 'frontend/app/chat-customization-css/globals.css', startLine: 1, endLine: 48,
    extraTabs: [{ filePath: 'frontend/app/chat-customization-css/page.tsx', startLine: 1, endLine: 24 }, rt('css')],
    prompt: 'Hi! In one sentence, what can you do?',
  },
  {
    id: 'slots', name: 'Custom Look and Feel - Slots', videoName: 'Slots',
    docPath: 'custom-look-and-feel/slots', route: 'chat-slots',
    ideFile: 'frontend/app/chat-slots/page.tsx', startLine: 1, endLine: 16,
    extraTabs: [
      { filePath: 'frontend/app/chat-slots/custom-components/page.tsx', startLine: 1, endLine: 24 },
      { filePath: 'frontend/app/chat-slots/tool-calls/page.tsx', startLine: 1, endLine: 25 },
      { filePath: 'frontend/app/chat-slots/layout.tsx', startLine: 1, endLine: 11 },
    ],
    prompt: 'Write a short sonnet about AI.',
  },
  {
    id: 'markdown', name: 'Custom Look and Feel - Markdown', videoName: 'Markdown',
    docPath: 'custom-look-and-feel/markdown', route: 'custom-look-and-feel/markdown/tags',
    ideFile: 'frontend/app/custom-look-and-feel/markdown/tags/page.tsx', startLine: 1, endLine: 31,
    extraTabs: [
      { filePath: 'frontend/app/custom-look-and-feel/markdown/tags/my-markdown.css', startLine: 1, endLine: 14 },
      { filePath: 'frontend/app/custom-look-and-feel/markdown/classname/page.tsx', startLine: 1, endLine: 13 },
      { filePath: 'frontend/app/custom-look-and-feel/markdown/replace/page.tsx', startLine: 1, endLine: 15 },
    ],
    prompt: 'Reply with a markdown h2 heading and a link to https://react.dev',
  },
  {
    id: 'headless-ui', name: 'Custom Look and Feel - Headless UI', videoName: 'HeadlessUI',
    docPath: 'custom-look-and-feel/headless-ui', route: 'headless-simple',
    ideFile: 'frontend/app/headless-simple/page.tsx', startLine: 1, endLine: 83,
    extraTabs: [rt('headless-ui')],
    prompt: 'What is the capital of France? One sentence.',
  },
  {
    id: 'reasoning-messages', name: 'Custom Look and Feel - Reasoning Messages', videoName: 'ReasoningMessages',
    docPath: 'custom-look-and-feel/reasoning-messages', route: 'custom-look-and-feel/reasoning-messages/header',
    ideFile: 'frontend/app/custom-look-and-feel/reasoning-messages/header/page.tsx', startLine: 1, endLine: 40,
    extraTabs: [
      { filePath: 'frontend/app/custom-look-and-feel/reasoning-messages/content/page.tsx', startLine: 1, endLine: 32 },
      { filePath: 'frontend/app/custom-look-and-feel/reasoning-messages/render-prop/page.tsx', startLine: 1, endLine: 30 },
      rt('reasoning-messages', 50),
    ],
    prompt: 'A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'multimodal', name: 'Multimodal Attachments', videoName: 'Multimodal',
    docPath: 'multimodal-attachments', route: 'multimodal',
    ideFile: 'frontend/app/multimodal/page.tsx', startLine: 1, endLine: 19,
    extraTabs: [rt('multimodal')],
    prompt: 'What is in this image?', // sent after attaching frontend/public/demo-files/sample.png (ACTIONS_A)
  },
  {
    id: 'voice', name: 'Voice', videoName: 'Voice',
    docPath: 'voice', route: 'voice',
    ideFile: 'frontend/app/api/copilotkit-voice/[[...slug]]/route.ts', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'frontend/app/voice/transcription-service.ts', startLine: 1, endLine: 18 },
      { filePath: 'frontend/app/voice/page.tsx', startLine: 1, endLine: 15 },
    ],
    // Spoken through the mic, not typed: assets/voice-prompt.wav is the take's fake mic.
    prompt: 'What is the weather in Tokyo?',
    fakeMicWav: 'assets/voice-prompt.wav',
    timeouts: { replyStartMs: 120_000, replyStreamMs: 90_000 },
  },
  {
    id: 'reasoning', name: 'Generative UI - Reasoning', videoName: 'Reasoning',
    docPath: 'generative-ui/reasoning', route: 'reasoning',
    ideFile: 'frontend/app/reasoning/page.tsx', startLine: 1, endLine: 21,
    extraTabs: [{ filePath: 'frontend/app/reasoning/reasoning-block.tsx', startLine: 1, endLine: 42 }, rt('reasoning', 50)],
    prompt: 'A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'prebuilt-components-copilot-threads-drawer', name: 'Prebuilt Components - Threads Drawer', videoName: 'ThreadsDrawer',
    docPath: 'prebuilt-components/copilot-threads-drawer', route: 'threads-drawer',
    ideFile: 'frontend/app/threads-drawer/page.tsx', startLine: 1, endLine: 22,
    extraTabs: [rt('threads-drawer')],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'headless-threads', name: 'Headless Threads', videoName: 'HeadlessThreads',
    docPath: 'headless-threads', route: 'headless-threads',
    ideFile: 'frontend/app/api/copilotkit-headless-threads/[[...slug]]/route.ts', startLine: 1, endLine: 72,
    extraTabs: [
      { filePath: 'frontend/app/headless-threads/ThreadSidebar.tsx', startLine: 1, endLine: 38 },
      { filePath: 'frontend/app/headless-threads/App.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/headless-threads/page.tsx', startLine: 1, endLine: 16 },
    ],
    prompt: 'Say hi in five words.',
  },
  {
    id: 'frontend-tools', name: 'App Control - Frontend Tools', videoName: 'FrontendTools',
    docPath: 'frontend-tools', route: 'frontend-tools',
    ideFile: 'frontend/app/api/copilotkit-frontend-tools/[[...slug]]/route.ts', startLine: 1, endLine: 50,
    extraTabs: [
      { filePath: 'frontend/app/frontend-tools/background-tool.tsx', startLine: 1, endLine: 22 },
      { filePath: 'frontend/app/frontend-tools/page.tsx', startLine: 1, endLine: 16 },
    ],
    prompt: 'Change the background to a blue gradient.',
  },
];
