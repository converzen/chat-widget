/**
 * Looks after a running voice call on phones:
 *  - keeps the screen on (Screen Wake Lock): once a phone locks itself, the
 *    browser's microphone delivers only silence while playback carries on;
 *  - notices when the system mutes or ends the microphone track;
 *  - reports these moments as `client_event`s, so the server log can be laid
 *    next to a recording.
 *
 * Everything here is best effort: a browser without the APIs, or a refused
 * wake lock (low battery), never affects the call.
 */
import { deviceKind, findMicKind } from './micKind';
import type { VoiceClientEventName, VoiceClientMessage, VoiceMicSettings } from '../types';

/** A shorter mute is not worth telling the visitor about. */
const MUTE_NOTICE_DELAY_MS = 1500;

export interface CallGuardParams {
  track: MediaStreamTrack | undefined;
  report: (message: VoiceClientMessage) => void;
  onMicMuted?: (muted: boolean) => void;
  log: (message: string) => void;
}

/** What the browser really applied - constraints are only wishes. */
async function micSettings(track: MediaStreamTrack): Promise<VoiceMicSettings> {
  const s = track.getSettings?.() ?? {};
  // Newer browsers may report echoCancellation as a mode name ("all").
  const flag = (v: unknown) => (v === undefined ? undefined : Boolean(v));
  const device = deviceKind();
  return {
    device,
    ...(await findMicKind(track, device)),
    echo_cancellation: flag(s.echoCancellation),
    noise_suppression: flag(s.noiseSuppression),
    auto_gain_control: flag(s.autoGainControl),
  };
}

/** Starts guarding; returns the function that ends it. */
export function startCallGuard({ track, report, onMicMuted, log }: CallGuardParams): () => void {
  const startedAt = Date.now();
  const listeners = new AbortController();
  const { signal } = listeners;
  let ended = false;
  let wakeLock: WakeLockSentinel | null = null;
  let requesting = false;
  let muteTimer: ReturnType<typeof setTimeout> | undefined;
  let muteNoticed = false;

  const event = (name: VoiceClientEventName, mic?: VoiceMicSettings) => {
    log(`client event: ${name}`);
    report({ type: 'client_event', event: name, call_ms: Date.now() - startedAt, ...(mic ? { mic } : {}) });
  };

  const keepScreenOn = async () => {
    if (ended || requesting || wakeLock || document.visibilityState !== 'visible') return;
    if (!navigator.wakeLock) {
      event('wake_lock_failed');
      return;
    }
    requesting = true;
    try {
      const lock = await navigator.wakeLock.request('screen');
      if (ended) {
        void lock.release().catch(() => {});
        return;
      }
      wakeLock = lock;
      event('wake_lock_on');
      // The browser drops the lock itself when the page is hidden.
      lock.addEventListener('release', () => {
        if (wakeLock === lock) wakeLock = null;
        if (!ended) event('wake_lock_off');
      });
    } catch (err) {
      log(`wake lock refused: ${String(err)}`);
      if (!ended) event('wake_lock_failed');
    } finally {
      requesting = false;
    }
  };

  const micGone = () => {
    if (muteNoticed || muteTimer !== undefined) return;
    muteTimer = setTimeout(() => {
      muteTimer = undefined;
      muteNoticed = true;
      onMicMuted?.(true);
    }, MUTE_NOTICE_DELAY_MS);
  };
  const micBack = () => {
    clearTimeout(muteTimer);
    muteTimer = undefined;
    if (!muteNoticed) return;
    muteNoticed = false;
    onMicMuted?.(false);
  };

  if (track) {
    void micSettings(track).then((mic) => { if (!ended) event('mic_settings', mic); });
    track.addEventListener('mute', () => { event('mic_muted'); micGone(); }, { signal });
    track.addEventListener('unmute', () => { event('mic_unmuted'); micBack(); }, { signal });
    track.addEventListener('ended', () => { event('mic_ended'); micGone(); }, { signal });
    if (track.muted) { event('mic_muted'); micGone(); }
  }

  document.addEventListener('visibilitychange', () => {
    const visible = document.visibilityState === 'visible';
    event(visible ? 'page_visible' : 'page_hidden');
    if (visible) void keepScreenOn();
  }, { signal });
  void keepScreenOn();

  return () => {
    if (ended) return;
    ended = true;
    listeners.abort();
    clearTimeout(muteTimer);
    const lock = wakeLock;
    wakeLock = null;
    void lock?.release().catch(() => {});
  };
}
