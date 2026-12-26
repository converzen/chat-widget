// Smoke test for the built voice session (run after `pnpm run build`), with
// faked browser APIs: wake lock, mic mute notice, client events, constraints.
// A real phone is still needed to see what its browser actually does.
import { createChatCore } from '../dist/core.mjs';
import { createVoiceSession } from '../dist/voice-session.mjs';

let failures = 0;
const assert = (cond, msg) => {
  if (!cond) failures++;
  console[cond ? 'log' : 'error'](cond ? 'ok:' : 'FAIL:', msg);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const doc = Object.assign(new EventTarget(), { visibilityState: 'visible' });
globalThis.document = doc;
const show = (state) => { doc.visibilityState = state; doc.dispatchEvent(new Event('visibilitychange')); };

let locks = [];
let refuse = false;
let gate = null; // holds a wake lock request open
const wakeLock = {
  request: async () => {
    if (gate) await gate;
    if (refuse) throw new Error('NotAllowedError');
    const l = Object.assign(new EventTarget(), { released: false });
    l.release = async () => { if (!l.released) { l.released = true; l.dispatchEvent(new Event('release')); } };
    locks.push(l);
    return l;
  },
};
let track, asked, channel;
let micLabel = "Default - Anna's AirPods";
const nav = {
  wakeLock,
  mediaDevices: {
    getUserMedia: async (c) => {
      asked = c.audio;
      track = Object.assign(new EventTarget(), {
        label: micLabel, muted: false, stop() {}, getSettings: () => ({ echoCancellation: 'all', noiseSuppression: false, autoGainControl: true }),
      });
      return { getTracks: () => [track], getAudioTracks: () => [track] };
    },
  },
};
Object.defineProperty(globalThis, 'navigator', { value: nav, configurable: true });
globalThis.RTCPeerConnection = class {
  createDataChannel() {
    channel = { readyState: 'connecting', sent: [], send(m) { this.sent.push(JSON.parse(m)); } };
    return channel;
  }
  addTrack() {}
  async createOffer() { return { sdp: 'offer' }; }
  async setLocalDescription() {}
  async setRemoteDescription() {}
  close() {}
};
let offerStatus = 200;
let bearer = [];
let rejectToken = null; // a token the server answers with 401
globalThis.fetch = async (url, init) =>
  String(url).includes('/offer')
    ? (bearer.push(init.headers.Authorization),
      new Response(JSON.stringify({ sdp: 'answer' }), {
        status: init.headers.Authorization === `Bearer ${rejectToken}` ? 401 : offerStatus,
      }))
    : new Response(JSON.stringify({ token: 't', client_id: 'c' }), { status: 200 });

const names = () => channel.sent.map((m) => m.event);
const start = async (config = {}) => {
  const core = createChatCore(
    { chatUrl: 'http://chat.test', apiKey: 'k', persistMessages: false, ...config },
    { voiceSessionFactory: createVoiceSession },
  );
  await sleep(10);
  await core.startVoice(null);
  await sleep(10);
  return core;
};

for (const [label, kind] of [
  ['Headset earpiece', 'built_in'], ['Speakerphone', 'built_in'], ['Bluetooth headset', 'headset'], ['Wired headset', 'headset'],
  ['Default', 'unknown'], [undefined, 'unknown'], ['Jabra Speak 510', 'external'], ['Kopfhörer (WH-1000XM4 Hands-Free AG Audio)', 'headset'],
  ['MacBook Pro Microphone (Built-in)', 'built_in'], ['iPhone Microphone', 'built_in'], ['Built-in Audio Analog Stereo', 'built_in'],
  ['Default - Microphone Array (Intel Smart Sound)', 'built_in'], ['HD Pro Webcam C920', 'external'], ['Logitech USB Headset', 'headset'],
]) {
  micLabel = label;
  const core = await start();
  channel.readyState = 'open';
  channel.onopen();
  assert(channel.sent[0].mic.kind === kind, `mic kind: ${label} is ${kind}`);
  core.stopVoice();
  await sleep(5);
}
micLabel = "Default - Anna's AirPods";
locks = [];

{
  const core = await start();
  assert(asked === true, 'constraints: browser defaults unless configured');
  assert(locks.length === 1 && !locks[0].released, 'wake lock: requested when the call starts');
  channel.readyState = 'open';
  channel.onopen();
  assert(names().join() === 'mic_settings,wake_lock_on', 'events: those before the channel opened are sent once it does');
  assert(JSON.stringify(channel.sent[0].mic) === '{"kind":"headset","echo_cancellation":true,"noise_suppression":false,"auto_gain_control":true}', 'events: mic kind and applied settings, mode names as booleans');
  assert(!JSON.stringify(channel.sent).includes('Anna'), 'events: the name of the microphone is not sent');

  show('hidden');
  await locks[0].release(); // the browser does this
  show('visible');
  await sleep(10);
  assert(locks.length === 2 && !locks[1].released, 'wake lock: requested again when the page is back');
  assert(names().slice(2).join() === 'page_hidden,wake_lock_off,page_visible,wake_lock_on', 'events: hidden/visible and lock changes reported in order');

  const notices = () => core.getState().messages.filter((m) => m.content.includes('muted by your device')).length;
  track.dispatchEvent(new Event('mute'));
  await sleep(50);
  track.dispatchEvent(new Event('unmute'));
  await sleep(1700);
  assert(notices() === 0, 'mic: a brief mute is reported but shows no notice');
  track.dispatchEvent(new Event('mute'));
  await sleep(1700);
  assert(core.getState().voiceMicMuted && notices() === 1, 'mic: a longer mute shows one notice');
  track.dispatchEvent(new Event('unmute'));
  assert(!core.getState().voiceMicMuted, 'mic: unmute clears the state');

  core.stopVoice();
  const sent = channel.sent.length;
  show('hidden'); show('visible');
  await sleep(10);
  assert(locks[1].released && locks.length === 2 && channel.sent.length === sent, 'stop: lock released, nothing reported or requested afterwards');
  core.dispose();
}
{
  locks = [];
  let open;
  gate = new Promise((r) => { open = r; });
  const core = await start({ voiceAudioProcessing: { echoCancellation: false } });
  assert(JSON.stringify(asked) === '{"echoCancellation":false}', 'constraints: only the configured ones are asked for');
  core.stopVoice();
  open(); gate = null;
  await sleep(10);
  assert(locks.length === 1 && locks[0].released, 'wake lock: granted after hanging up is given back');
  core.dispose();
}
{
  refuse = true;
  const core = await start();
  assert(core.getState().voiceStatus !== 'failed', 'wake lock: a refusal does not affect the call');
  core.dispose();
  refuse = false;
  nav.wakeLock = undefined;
  const old = await start();
  assert(old.getState().voiceStatus !== 'failed', 'wake lock: a browser without it still gets a call');
  old.dispose();
  nav.wakeLock = wakeLock;
}
{
  locks = [];
  offerStatus = 503;
  const core = await start();
  assert(core.getState().voiceStatus === 'failed' && locks.length === 0, 'a refused call takes no wake lock');
  core.dispose();
}

{
  offerStatus = 200;
  const login = (token) => ({ token, expiresAt: Math.floor(Date.now() / 1000) + 86400, email: 'me@example.com' });
  const core = await start({ endUserLicensing: true });
  channel.onmessage({ data: JSON.stringify({ type: 'error', message: 'flagged' }) });
  assert(!core.getState().showAuthNudge, 'limit: other errors offer no login');
  channel.onmessage({ data: JSON.stringify({ type: 'error', message: 'Limit!', code: 'rate_limited' }) });
  assert(core.getState().showAuthNudge && core.getState().messages.at(-1).content === 'Limit!', 'limit: reached during a call, message shown and login offered');
  channel.onmessage({ data: JSON.stringify({ type: 'response', text: 'Hi again', session_id: 's1' }) });
  await new Promise((r) => setTimeout(r, 20));
  assert(!core.getState().showAuthNudge, 'limit: the notice goes away once the bot answers again');
  channel.onmessage({ data: JSON.stringify({ type: 'error', message: 'Limit!', code: 'rate_limited' }) });
  core.authenticateEndUser(login('eu'));
  assert(core.getState().voiceStatus === 'stopped' && !core.getState().showAuthNudge, 'limit: logging in ends the blocked call');
  bearer = [];
  await core.startVoice(null);
  assert(bearer.join() === 'Bearer eu', 'login: the next call uses it');
  core.stopVoice();

  bearer = [];
  rejectToken = 'eu';
  await core.startVoice(null);
  assert(bearer.join() === 'Bearer eu,Bearer t' && core.getState().endUserAuth === null && core.getState().voiceStatus !== 'failed', 'login: a rejected one is dropped and the call starts without it');
  core.dispose();
}

console.log(failures === 0 ? '\nAll voice smoke checks passed.' : `\n${failures} voice smoke check(s) FAILED.`);
process.exit(failures === 0 ? 0 : 1);
