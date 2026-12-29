import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { test } from 'node:test';
import { type Page } from 'playwright';
import { endedSince, runState, startRunWatch } from '../core/run-watch';

/** A page whose CDP session is an emitter; `body` answers Network.getResponseBody. */
async function watched(body: string) {
  const cdp = new EventEmitter() as EventEmitter & { send: (m: string) => Promise<unknown> };
  cdp.send = async (m) => (m === 'Network.getResponseBody' ? { body, base64Encoded: false } : {});
  const page = { context: () => ({ newCDPSession: async () => cdp }) } as unknown as Page;
  await startRunWatch(page);
  return { page, cdp };
}
const tick = () => new Promise((r) => setTimeout(r, 5));
const post = (cdp: EventEmitter, mimeType: string, status = 200) => {
  cdp.emit('Network.requestWillBeSent', { requestId: '1', type: 'Fetch', request: { method: 'POST', url: 'http://x/api/copilotkit/agent/a/run' } });
  cdp.emit('Network.responseReceived', { requestId: '1', response: { status, mimeType } });
  cdp.emit('Network.loadingFinished', { requestId: '1' });
};
const frame = (cdp: EventEmitter, event: object) =>
  cdp.emit('Network.webSocketFrameReceived', { response: { opcode: 1, payloadData: JSON.stringify(['3', null, 'thread:t', 'ag_ui_event', event]) } });
const TICKET = JSON.stringify({ threadId: 't', runId: 'mine', joinToken: 'j' });

test('a run handed to a WebSocket ends on its own RUN_FINISHED, not on the POST', async () => {
  const { page, cdp } = await watched(TICKET);
  post(cdp, 'application/json');
  await tick();
  assert.equal(runState(page).active, true);
  frame(cdp, { type: 'RUN_FINISHED', runId: 'other' });
  assert.equal(endedSince(page, 0), undefined);
  frame(cdp, { type: 'RUN_FINISHED', runId: 'mine' });
  assert.equal(endedSince(page, 0)?.kind, 'finished');
});

test('a socket end that arrives before the POST body is read still counts', async () => {
  const { page, cdp } = await watched(TICKET);
  frame(cdp, { type: 'RUN_ERROR', runId: 'mine', message: 'boom' });
  post(cdp, 'application/json');
  await tick();
  assert.equal(endedSince(page, 0)?.message, 'boom');
});

test('event-stream, plain JSON and HTTP error runs still end with the response', async () => {
  for (const [mime, status, kind] of [['text/event-stream', 200, 'finished'], ['application/json', 200, 'finished'], ['application/json', 500, 'error']] as const) {
    const { page, cdp } = await watched('{}');
    post(cdp, mime, status);
    await tick();
    assert.equal(endedSince(page, 0)?.kind, kind);
  }
});
