// Minimal smoke test for the built dist/core.mjs (run after `pnpm run
// build`). Not a substitute for exercising test.html in a real browser
// against a real cvz-chat env (see README's Testing section) - this only
// validates the store's own wiring (subscribe/getState stability, action
// methods, error-path state transitions) against an intentionally
// unreachable chatUrl, since there's no headless-browser/network-fetch
// harness in this project.
import { createChatCore } from '../dist/core.mjs';

if (typeof globalThis.localStorage === 'undefined') {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
}

let failures = 0;
function assert(cond, msg) {
  if (!cond) {
    failures++;
    console.error('FAIL:', msg);
  } else {
    console.log('ok:', msg);
  }
}

const events = [];
const core = createChatCore({
  chatUrl: 'http://127.0.0.1:1', // deliberately unreachable - exercises the error path
  getToken: async () => ({ token: 'fake-token', expiresAt: undefined }),
  persistMessages: false,
});

const unsubscribe = core.subscribe(() => events.push('notified'));

const s1 = core.getState();
const s2 = core.getState();
assert(s1 === s2, 'getState() returns the same reference when nothing changed');

assert(s1.isOpen === false, 'isOpen defaults to false without autoOpen');
core.open();
assert(core.getState().isOpen === true, 'open() sets isOpen true');
assert(events.includes('notified'), 'subscribe() listener fires on state change');

core.close();
assert(core.getState().isOpen === false, 'close() sets isOpen false');

await new Promise((resolve) => setTimeout(resolve, 50)); // let async loadHistory settle
assert(core.getState().messages.length === 1, 'seeds the initial greeting message when history is empty');
assert(core.getState().messages[0].role === 'SYSTEM', 'initial message is a SYSTEM greeting');

await core.sendMessage('hello there');
const afterSend = core.getState();
assert(afterSend.messages.some((m) => m.role === 'USER' && m.content === 'hello there'), 'sendMessage() appends the user message');
assert(afterSend.isStreaming === false, 'isStreaming resets to false after a failed request');
assert(
  afterSend.messages.some((m) => m.role === 'SYSTEM' && m.content.includes('Error')),
  'a network failure surfaces as a SYSTEM error message, not a thrown exception',
);

unsubscribe();

// historyKey: two stores with different keys must not see each other's
// history (or sessionId) - the per-persona switching case.
const b64 = (obj) => btoa(JSON.stringify(obj));
localStorage.setItem('hk-a', b64({ sessionId: 'session-a', messages: [{ role: 'USER', content: 'from a', createdAt: '' }] }));
const coreA = createChatCore({ chatUrl: 'http://127.0.0.1:1', getToken: async () => 'x', historyKey: 'hk-a' });
const coreB = createChatCore({ chatUrl: 'http://127.0.0.1:1', getToken: async () => 'x', historyKey: 'hk-b' });
await new Promise((resolve) => setTimeout(resolve, 50));
assert(coreA.getState().sessionId === 'session-a', 'historyKey: restores the sessionId stored under its own key');
assert(coreA.getState().messages[0]?.content === 'from a', 'historyKey: restores the messages stored under its own key');
assert(coreB.getState().sessionId === null, 'historyKey: a different key starts without a sessionId');
assert(coreB.getState().messages.length === 1 && coreB.getState().messages[0].role === 'SYSTEM', 'historyKey: a different key starts with just the greeting');
await coreB.clearHistory();
assert(localStorage.getItem('hk-a') !== null, 'historyKey: clearHistory() leaves other keys alone');
coreA.dispose();
coreB.dispose();
assert(typeof coreA.dispose === 'function', 'dispose() is exposed and safe to call while idle');

// client_id per account: two widgets for different accounts (publicIds) on
// one origin must each keep their own server-issued client_id.
const realFetch = globalThis.fetch;
let issued = 0;
globalThis.fetch = async (url, init) => {
  if (String(url).endsWith('/api/chat/client_id')) {
    const { widget_public_id } = JSON.parse(init.body);
    issued++;
    return new Response(JSON.stringify({ client_id: `cid-${widget_public_id}-${issued}` }), { status: 200 });
  }
  return realFetch(url, init);
};
async function clientIdFor(publicId) {
  let seen;
  const core = createChatCore({
    chatUrl: 'http://cvz.test',
    publicId,
    persistMessages: false,
    getToken: async (clientId) => { seen = clientId; return 'x'; },
  });
  await core.getTenantAuthToken();
  core.dispose();
  return seen;
}

localStorage.setItem('cvz_client_id_v2', 'cid-legacy');
assert((await clientIdFor('acct-a')) === 'cid-legacy', 'client_id: the first account adopts a pre-existing unkeyed client_id');
assert(localStorage.getItem('cvz_client_id_v2') === null, 'client_id: the unkeyed entry is gone after adoption');
const firstB = await clientIdFor('acct-b');
assert(firstB?.startsWith('cid-acct-b-'), 'client_id: a second account gets its own, freshly issued client_id');
assert((await clientIdFor('acct-a')) === 'cid-legacy', 'client_id: switching back keeps the first account\'s client_id');
assert((await clientIdFor('acct-b')) === firstB, 'client_id: ...and the second account\'s, without re-issuing');
assert(issued === 1, 'client_id: only one issuance across all the switching');
globalThis.fetch = realFetch;

// --- onUserMessage / onAssistantMessage hooks and cards, against a fake SSE
// stream (fetch mocked; rAF polyfilled since Node has none).
globalThis.requestAnimationFrame ??= (cb) => setTimeout(cb, 0);
globalThis.cancelAnimationFrame ??= (id) => clearTimeout(id);
const sseFetch = (answer) => async () => {
  const events = [
    { type: 'session_created', session_id: 'sess-1' },
    ...answer.split(' ').map((w, i) => ({ type: 'token', content: (i ? ' ' : '') + w })),
    { type: 'done' },
  ];
  const body = events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join('');
  return new Response(new ReadableStream({
    start(c) { c.enqueue(new TextEncoder().encode(body)); c.close(); },
  }), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
};
const settle = () => new Promise((resolve) => setTimeout(resolve, 30));

{
  globalThis.fetch = sseFetch('Nimm die Nudelmaschine');
  const userEvents = [];
  const hookEvents = [];
  const saved = [];
  const core = createChatCore({
    chatUrl: 'http://chat.test',
    getToken: async () => 'x',
    onSaveMessages: async (sessionId, messages) => { saved.push(messages); },
    onLoadMessages: async () => ({ sessionId: '', messages: [] }),
    onUserMessage: (e) => userEvents.push(e),
    onAssistantMessage: async (e) => {
      hookEvents.push(e);
      return [
        { title: 'Nudelmaschine', url: 'https://www.amazon.de/dp/B1?tag=x', merchant: 'Amazon', imageUrl: 'javascript:alert(1)' },
        { title: 'Kein Link', url: 'javascript:alert(1)' },
        { title: '', url: 'https://x.test' },
        { title: 'Unbezahlt', url: 'https://x.test/a', sponsored: false },
      ];
    },
  });
  await settle();
  await core.sendMessage('Wie mache ich Pasta?');
  await settle();
  const msgs = core.getState().messages;
  const answer = msgs.find((m) => m.role === 'ASSISTANT');
  assert(userEvents.length === 1 && userEvents[0].question === 'Wie mache ich Pasta?', 'hooks: onUserMessage gets the question');
  assert(hookEvents.length === 1 && hookEvents[0].answer === 'Nimm die Nudelmaschine' && hookEvents[0].question === 'Wie mache ich Pasta?' && hookEvents[0].sessionId === 'sess-1', 'hooks: onAssistantMessage gets question, full answer and sessionId');
  assert(answer?.cards?.length === 2, 'cards: invalid cards (no title, non-http url) are dropped');
  assert(answer?.cards?.[0].sponsored === true && answer.cards[0].imageUrl === undefined, 'cards: sponsored defaults to true, a non-http imageUrl is dropped');
  assert(answer?.cards?.[1].sponsored === false, 'cards: an explicit sponsored:false is kept');
  assert(saved.at(-1)?.find((m) => m.role === 'ASSISTANT')?.cards?.length === 2, 'cards: persisted via onSaveMessages');

  core.addCards([{ title: 'Wok', url: 'https://x.test/wok' }]);
  const replaced = core.getState().messages.find((m) => m.role === 'ASSISTANT');
  assert(replaced?.cards?.length === 1 && replaced.cards[0].title === 'Wok', 'addCards(): replaces the latest assistant message\'s cards');
  core.dispose();
}

{
  globalThis.fetch = sseFetch('Antwort');
  const core = createChatCore({
    chatUrl: 'http://chat.test',
    getToken: async () => 'x',
    persistMessages: false,
    onAssistantMessage: async () => { throw new Error('backend down'); },
  });
  await settle();
  const realError = console.error;
  console.error = () => {};
  await core.sendMessage('Frage');
  await settle();
  console.error = realError;
  const st = core.getState();
  assert(st.messages.some((m) => m.role === 'ASSISTANT' && m.content === 'Antwort' && !m.cards), 'hooks: a failing onAssistantMessage leaves the answer intact, no cards');
  assert(st.isStreaming === false && !st.messages.some((m) => m.role === 'SYSTEM' && m.content.includes('Error')), 'hooks: a failing hook is not surfaced as a chat error');
  core.dispose();
}

{
  globalThis.fetch = sseFetch('Antwort');
  let resolveHook;
  const core = createChatCore({
    chatUrl: 'http://chat.test',
    getToken: async () => 'x',
    persistMessages: false,
    onAssistantMessage: () => new Promise((resolve) => { resolveHook = resolve; }),
  });
  await settle();
  await core.sendMessage('Frage');
  await settle();
  await core.clearHistory();
  resolveHook([{ title: 'Zu spät', url: 'https://x.test' }]);
  await settle();
  assert(!core.getState().messages.some((m) => m.cards), 'cards: arriving after clearHistory() are dropped');
  core.dispose();
}

{
  // A restored sessionId the server no longer has (purged / version deleted):
  // the continuation answers session_expired, the widget retries once as a
  // new conversation and adopts the new session.
  const calls = [];
  const fresh = sseFetch('Neu');
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), body: JSON.parse(init.body) });
    if (String(url).includes('/continuation/')) {
      const body = `data: ${JSON.stringify({ type: 'error', code: 'session_expired', message: 'Your session has expired' })}\n\n`;
      return new Response(new ReadableStream({
        start(c) { c.enqueue(new TextEncoder().encode(body)); c.close(); },
      }), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    }
    return fresh();
  };
  const saved = [];
  const core = createChatCore({
    chatUrl: 'http://chat.test',
    getToken: async () => 'x',
    onSaveMessages: async (sessionId) => { saved.push(sessionId); },
    onLoadMessages: async () => ({ sessionId: 'stale-sess', messages: [] }),
  });
  await settle();
  await core.sendMessage('Frage');
  await settle();
  const st = core.getState();
  assert(calls.length === 2 && calls[0].url.includes('/continuation/') && calls[1].url.includes('/completion/') && calls[1].body.session === undefined, 'session_expired: retried once as a new conversation');
  assert(st.sessionId === 'sess-1' && saved.at(-1) === 'sess-1', 'session_expired: the new session replaces the stale one');
  assert(st.messages.some((m) => m.role === 'ASSISTANT' && m.content === 'Neu') && !st.messages.some((m) => m.content.includes('expired')), 'session_expired: answered, no error shown');
  core.dispose();
}
globalThis.fetch = realFetch;

// --- end-user login (endUserLicensing) ---
{
  const realFetch = globalThis.fetch;
  const sources = [];
  globalThis.EventSource = class {
    static CLOSED = 2;
    readyState = 0;
    constructor(url) { this.url = url; sources.push(this); }
    close() { this.readyState = 2; }
  };
  let loginBody = null;
  let loginHeaders = null;
  globalThis.fetch = async (url, init) => {
    if (String(url).endsWith('/start_login')) {
      loginBody = JSON.parse(init.body);
      loginHeaders = init.headers;
      return new Response(JSON.stringify({ pending_id: 'p1' }), { status: 200 });
    }
    return new Response('{}', { status: 200 });
  };
  const base = { chatUrl: 'http://chat.test', getToken: async () => 'tenant', persistMessages: false, endUserLicensing: true, locale: 'de' };
  const make = (historyKey) => createChatCore({ ...base, historyKey });
  const verified = JSON.stringify({ status: 'verified', chat_token: 'eu-token', expires_at: Math.floor(Date.now() / 1000) + 86400 });
  const tick = () => new Promise((r) => setTimeout(r, 20));

  const botA = make('a');
  let sent = false;
  void botA.loginEndUser('me@example.com', () => { sent = true; });
  await tick();
  assert(sent && loginBody.email === 'me@example.com' && loginBody.language === 'de', 'login: link requested, with the language');
  sources[0].onerror(); // phone suspended the page; EventSource reconnects by itself
  await tick();
  assert(sources[0].readyState !== 2 && botA.getState().endUserAuth === null, 'login: a dropped connection does not end the wait');

  botA.dispose(); // page reloaded before the link was opened
  const reloaded = make('a');
  await tick();
  assert(sources.length === 2, 'login: a reloaded page keeps waiting for the link');
  sources[1].onmessage({ data: verified });
  await tick();
  assert(reloaded.getState().endUserAuth?.token === 'eu-token', 'login: completed after the reload');

  assert(make('a').getState().endUserAuth?.token === 'eu-token', 'login: remembered for this bot');
  assert(make('b').getState().endUserAuth === null, 'login: not used for another bot');
  assert(createChatCore({ ...base, historyKey: 'a', endUserLicensing: false }).getState().endUserAuth === null, 'login: ignored when the feature is off');
  reloaded.deauthenticateEndUser();
  assert(make('a').getState().endUserAuth === null, 'login: signing out forgets it');

  // The emailed link opens a second tab: that one may complete the login.
  const listeners = new Set();
  globalThis.window = { addEventListener: (_, f) => listeners.add(f), removeEventListener: (_, f) => listeners.delete(f) };
  const otherTab = make('a');
  otherTab.authenticateEndUser({ token: 'tab2', expiresAt: Math.floor(Date.now() / 1000) + 86400, email: 'me@example.com' });
  otherTab.deauthenticateEndUser();
  const thisTab = make('a');
  const keys = [];
  const setItem = globalThis.localStorage.setItem;
  globalThis.localStorage.setItem = (k, v) => { keys.push(k); setItem(k, v); };
  otherTab.authenticateEndUser({ token: 'tab2', expiresAt: Math.floor(Date.now() / 1000) + 86400, email: 'me@example.com' });
  globalThis.localStorage.setItem = setItem;
  const notify = (key) => listeners.forEach((f) => f({ key }));
  notify('something else');
  assert(thisTab.getState().endUserAuth === null, 'tabs: other storage changes are ignored');
  const key = keys.find((k) => k.includes('end_user_auth'));
  notify(key);
  assert(thisTab.getState().endUserAuth?.token === 'tab2', 'tabs: a login in another tab is taken over');
  otherTab.deauthenticateEndUser();
  notify(key);
  assert(thisTab.getState().endUserAuth === null, 'tabs: so is signing out');

  // Signing out: the next person must not find the previous one's
  // conversation or address; an expired login changes neither.
  const login = (email) => ({ token: email, expiresAt: Math.floor(Date.now() / 1000) + 86400, email });
  const hello = () => thisTab.getState().messages.some((m) => m.content === 'hello');
  const lastEmail = () => localStorage.getItem([...keys].find((k) => k.includes('last_email')));
  await tick(); // history loaded
  thisTab.authenticateEndUser(login('me@example.com'));
  await thisTab.sendMessage('hello');
  thisTab.deauthenticateEndUser();
  assert(hello() && lastEmail() === 'me@example.com', 'sign-out: a login that expired keeps conversation and address');
  thisTab.authenticateEndUser(login('me@example.com'));
  assert(hello(), 'sign-out: the same address again keeps the conversation');
  thisTab.signOutEndUser();
  await tick();
  assert(!hello() && thisTab.getState().endUserAuth === null, 'sign-out: conversation cleared');
  assert(lastEmail() === null, 'sign-out: address forgotten');
  thisTab.authenticateEndUser(login('me@example.com'));
  await thisTab.sendMessage('hello');
  thisTab.authenticateEndUser(login('other@example.com'));
  await tick();
  assert(!hello() && thisTab.getState().endUserAuth.email === 'other@example.com', 'sign-out: another address starts a new conversation');

  await thisTab.sendMessage('hello');
  otherTab.deauthenticateEndUser(); // expired over there
  notify(key);
  assert(hello() && thisTab.getState().endUserAuth === null, 'tabs: a login that expired in another tab keeps the conversation');
  thisTab.authenticateEndUser(login('me@example.com'));
  otherTab.signOutEndUser();
  notify(key);
  await tick();
  assert(!hello() && thisTab.getState().endUserAuth === null, 'tabs: signing out in another tab clears it here, too');
  otherTab.dispose(); thisTab.dispose();
  delete globalThis.window;

  assert(!('X-Client-Id' in loginHeaders), 'login: a getToken token already carries the client_id');
  const keyBot = createChatCore({ ...base, getToken: undefined, apiKey: 'k', publicId: 'pub', historyKey: 'k' });
  const loginFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) =>
    String(url).endsWith('/client_id') ? new Response(JSON.stringify({ client_id: 'cid-1' }), { status: 200 }) : loginFetch(url, init);
  void keyBot.loginEndUser('me@example.com');
  await tick();
  assert(loginHeaders['X-API-Key'] === 'k' && typeof loginHeaders['X-Client-Id'] === 'string', 'login: an apiKey embed sends its client_id');
  keyBot.dispose();
  globalThis.fetch = loginFetch;

  const refused = make('c');
  const waiting = refused.loginEndUser('me@example.com');
  await tick();
  sources.at(-1).readyState = 2;
  sources.at(-1).onerror();
  assert((await waiting) === 'error', 'login: a refused wait request ends it');
  const before = sources.length;
  make('c'); // an unloading page looks the same as a refused request
  assert(sources.length === before + 1, 'login: ... but is tried again after a reload');

  // endUserLicensing: 'page' - the account page in a new tab
  const tabs = [];
  let blocked = false;
  let linkStatus = 200;
  let linkCall = null;
  globalThis.window = {
    addEventListener() {}, removeEventListener() {},
    location: { href: 'https://site.test/rezept' },
    open: () => { if (blocked) return null; const t = { location: {}, opener: 'site', close() { t.closed = true; } }; tabs.push(t); return t; },
  };
  globalThis.fetch = async (url, init) => {
    if (!String(url).endsWith('/account_link')) return new Response('{}', { status: 200 });
    linkCall = { ...JSON.parse(init.body), auth: init.headers.Authorization };
    if (linkStatus !== 200) return new Response(JSON.stringify('no'), { status: linkStatus });
    const own = linkCall.auth === 'Bearer eu-token';
    return new Response(JSON.stringify({ url: 'https://account.test/#x', pending_id: own ? null : 'p2' }), { status: 200 });
  };
  const page = createChatCore({ ...base, endUserLicensing: 'page', historyKey: 'page' });
  let opened = false;
  const signingIn = page.openAccountPage(false, () => { opened = true; });
  assert(tabs.length === 1, 'page: the tab is opened within the click');
  await tick();
  assert(opened && tabs[0].location.href === 'https://account.test/#x' && tabs[0].opener === null, 'page: ... and led to the page');
  assert(linkCall.auth === 'Bearer tenant' && linkCall.return_url === 'https://site.test/rezept' && linkCall.language === 'de', 'page: with the way back and the language');
  sources.at(-1).onmessage({ data: JSON.stringify({ ...JSON.parse(verified), email: 'me@example.com' }) });
  assert((await signingIn) === 'verified' && page.getState().endUserAuth.email === 'me@example.com', 'page: signing in there signs in here');
  blocked = true;
  assert((await page.openAccountPage(true)) === 'opened' && linkCall.auth === 'Bearer eu-token', 'page: a signed-in visitor takes the login along');
  assert(globalThis.window.location.href === 'https://account.test/#x', 'page: a blocked tab falls back to this one');
  blocked = false;
  linkStatus = 401;
  const failed = await page.openAccountPage(true).catch((e) => e.message);
  assert(failed === 'no' && tabs.at(-1).closed && page.getState().endUserAuth === null, 'page: a rejected login is dropped and the empty tab closed');
  page.dispose();
  delete globalThis.window;
  globalThis.fetch = realFetch;
}

// --- voice: background voices notice ---
for (const [label, expected] of [[undefined, 'other voices'], ['Bitte leiser', 'Bitte leiser']]) {
  let callbacks;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ token: 'voice-token' }), { status: 200 });
  const core = createChatCore(
    { chatUrl: 'http://chat.test', getToken: async () => 'x', persistMessages: false, voiceBackgroundVoicesLabel: label },
    { voiceSessionFactory: async (p) => { callbacks = p.callbacks; return { stop() {}, send: () => true }; } },
  );
  await core.startVoice(null);
  callbacks.onStatusChange('connected');
  callbacks.onEvent({ type: 'status', stage: 'listening' });
  callbacks.onEvent({ type: 'notice', code: 'background_voices', message: 'fallback' });
  const st = core.getState();
  assert(st.messages.at(-1).role === 'SYSTEM' && st.messages.at(-1).content.includes(expected), `notice: background voices shown (${label ? 'own' : 'default'} text)`);
  assert(st.voiceStatus === 'connected' && st.voiceStage === 'listening' && !st.voiceError, 'notice: the call goes on');
  callbacks.onEvent({ type: 'notice', code: 'something_new' });
  assert(core.getState().messages.length === st.messages.length, 'notice: an unknown one without text is ignored');
  core.dispose();
  globalThis.fetch = realFetch;
}

// --- voice: a rejected host token is replaced once ---
for (const recovers of [true, false]) {
  let minted = 0;
  const used = [];
  const core = createChatCore(
    // no expiresAt: the widget can't know that the cached token is stale
    { chatUrl: 'http://chat.test', getToken: async () => `t${++minted}`, persistMessages: false },
    {
      voiceSessionFactory: async (p) => {
        used.push(p.token);
        if (used.length > 1 && !(recovers && p.token === 't2')) {
          throw Object.assign(new Error('offer rejected (401)'), {
            name: 'VoiceStartError', kind: 'unavailable', userMessage: 'Voice is not available', unauthorized: true,
          });
        }
        p.callbacks.onStatusChange('connected');
        return { stop() {}, send: () => true };
      },
    },
  );
  await core.startVoice(null);
  core.stopVoice();
  await core.startVoice(null);
  const st = core.getState();
  assert(used.join() === 't1,t1,t2', `voice 401: one retry with a new token (${used.join()})`);
  assert(
    recovers ? st.voiceStatus === 'connected' && !st.voiceError : st.voiceStatus === 'failed' && !!st.voiceError,
    `voice 401: ${recovers ? 'the call starts' : 'a second rejection is shown'}`,
  );
  core.dispose();
}

// --- cvz-chat's get_token answer passed on as is: expires_at in seconds ---
for (const [ttl, mints] of [[-60, 2], [900, 1]]) {
  let minted = 0;
  const core = createChatCore({
    chatUrl: 'http://chat.test',
    getToken: async () => ({ token: `t${++minted}`, expires_at: Math.floor(Date.now() / 1000) + ttl }),
    persistMessages: false,
  });
  await core.getTenantAuthToken();
  await core.getTenantAuthToken();
  assert(minted === mints, `expires_at: ${ttl < 0 ? 'an expired token is replaced' : 'a valid token is reused'}`);
  core.dispose();
}

console.log(failures === 0 ? '\nAll smoke checks passed.' : `\n${failures} smoke check(s) FAILED.`);
process.exit(failures === 0 ? 0 : 1);
