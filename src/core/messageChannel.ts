/**
 * The message channel: messages from cvz-chat to this page, apart from the
 * chat itself (GET /api/chat/messages/{session_id}, server-sent events).
 * ConverZen's own have `ns: 'cvz'`, those of a customer's plugin `'custom'`.
 *
 * It opens with the visitor's first turn on a page, not on page load: that
 * would need a token from the host for every page view. cvz-chat keeps recent
 * messages, so one sent before the channel is open isn't lost.
 */
import type { ChannelMessage } from '../types';

/** Without a turn for this long, it no longer reconnects. */
const IDLE_MS = 30 * 60_000;
const MIN_DELAY_MS = 500;
const MAX_DELAY_MS = 30_000;
/** A new session is not known to the server until its first turn is done. */
const MAX_NOT_FOUND = 10;
const NOT_FOUND_DELAY_MS = 5_000;

const LAST_KEY = 'cvz_last_message';

export interface MessageChannelParams {
  baseUrl: string;
  /** Request headers with the visitor's credentials. */
  getHeaders: (refresh: boolean) => Promise<Record<string, string>>;
  onMessage: (message: ChannelMessage) => void;
  /** Remember the last message across page loads (localStorage). */
  persist: boolean;
}

export interface MessageChannel {
  /** A turn of this session takes place: opens the channel, or keeps it open. */
  touch(sessionId: string): void;
  close(): void;
}

function loadLast(sessionId: string): number {
  try {
    const stored = JSON.parse(localStorage.getItem(LAST_KEY) || 'null');
    return stored?.session === sessionId ? Number(stored.id) || 0 : 0;
  } catch {
    return 0;
  }
}

function saveLast(sessionId: string, id: number): void {
  try {
    localStorage.setItem(LAST_KEY, JSON.stringify({ session: sessionId, id }));
  } catch {
    // storage unavailable: recent messages may arrive again after a reload
  }
}

/** The `data` of each event in a server-sent event stream. */
async function* eventData(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        if (line.startsWith('data:')) yield line.slice(5).trim();
      }
    }
  } finally {
    reader.releaseLock();
  }
}

export function createMessageChannel(params: MessageChannelParams): MessageChannel {
  let session: string | null = null;
  let lastTurn = 0;
  let running: AbortController | null = null;

  async function run(sessionId: string, { signal }: AbortController): Promise<void> {
    let last = params.persist ? loadLast(sessionId) : 0;
    let delay = MIN_DELAY_MS;
    let notFound = 0;
    let refused = false;

    while (!signal.aborted && Date.now() - lastTurn < IDLE_MS) {
      try {
        const headers = await params.getHeaders(refused);
        const res = await fetch(`${params.baseUrl}/api/chat/messages/${sessionId}`, {
          headers: { Accept: 'text/event-stream', ...headers, ...(last ? { 'Last-Event-ID': String(last) } : {}) },
          signal,
        });
        if (res.ok && res.body) {
          delay = MIN_DELAY_MS;
          notFound = 0;
          refused = false;
          for await (const data of eventData(res.body)) {
            if (signal.aborted) return;
            const message = parse(data);
            if (!message || Number(message.id) <= last) continue;
            last = Number(message.id);
            if (params.persist) saveLast(sessionId, last);
            params.onMessage(message);
          }
        } else if (res.status === 401 || res.status === 403) {
          if (refused) return; // also with a fresh token
          refused = true;
        } else if (res.status === 404) {
          if (++notFound >= MAX_NOT_FOUND) return;
          delay = Math.min(delay, NOT_FOUND_DELAY_MS);
        }
      } catch {
        // offline, or the connection was cut: try again below
      }
      if (signal.aborted) return;
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay = Math.min(delay * 2, MAX_DELAY_MS);
    }
  }

  function parse(data: string): ChannelMessage | null {
    try {
      const message = JSON.parse(data) as ChannelMessage;
      return message?.v === 1 && Number(message.id) > 0 ? message : null;
    } catch {
      return null;
    }
  }

  function close(): void {
    running?.abort();
    running = null;
    session = null;
  }

  return {
    touch(sessionId) {
      lastTurn = Date.now();
      if (running && session === sessionId) return;
      close();
      const mine = new AbortController();
      session = sessionId;
      running = mine;
      void run(sessionId, mine).finally(() => {
        // gave up: the next turn opens it again
        if (running === mine) close();
      });
    },
    close,
  };
}
