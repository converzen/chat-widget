import type { VoiceDeviceKind, VoiceMicKind } from '../types';

/** The phone's own microphones, as Android names them. "Headset earpiece" is
 *  the one you hold to your ear, not a headset. */
const PHONE = /^(speakerphone|headset earpiece)$/;
/** Conference speakers: on the table, whatever else their name says. */
const TABLE = /speakerphone|conference|\bspeak ?\d|freisprechtelefon/;
const HEADSET =
  /head(set|phone)|earphone|earbud|ear ?pods|air ?pods|\bbuds\b|hands-?free|kopfh(ö|oe)rer|ohrh(ö|oe)rer|freisprech|casque|auricular|cuffie|\bw[hf]-\d|bluetooth/;
const BUILT_IN =
  /built-?in|internal|intern(es|e)?\b|integriert|(macbook|imac|iphone|ipad).*mi[ck]|microphone array|mikrofonarray|realtek|digital microphone/;
const EXTERNAL = /webcam|camera|kamera|\busb\b|\byeti\b|\br(ø|o)de\b/;

/**
 * What kind of microphone a device name stands for; a guess, `unknown` when
 * the name says nothing ("Default"). Only this leaves the browser: the name
 * itself can hold a person's name ("Anna's AirPods").
 */
export function micKind(label: string | undefined): VoiceMicKind {
  // "Default - Headset (…)": Chrome's entry for the system's choice
  const name = (label ?? '').trim().toLowerCase().replace(/^(default|communications|standard|kommunikation) - /, '');
  if (PHONE.test(name)) return 'built_in';
  if (TABLE.test(name)) return 'external';
  if (HEADSET.test(name)) return 'headset';
  if (BUILT_IN.test(name)) return 'built_in';
  if (EXTERNAL.test(name)) return 'external';
  return 'unknown';
}

/** What the page runs on, as far as the browser tells. */
export function deviceKind(): VoiceDeviceKind {
  const nav = navigator as Navigator & { userAgentData?: { mobile?: boolean } };
  const ua = nav.userAgent ?? '';
  // an iPad calls itself a Mac, but no Mac has a touch screen
  if (/iPad|Tablet/.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1)) return 'tablet';
  if (nav.userAgentData?.mobile || /iPhone|Mobile/.test(ua)) return 'phone';
  return /Android/.test(ua) ? 'tablet' : 'computer';
}

/** Listing the devices must not hold up the report. */
const LIST_TIMEOUT_MS = 1000;

/**
 * The kind of the microphone in use. Chrome often names it just "Default";
 * then the list of devices has to tell: the entry it stands for (same
 * group), or else what is connected at all, which is only a guess.
 */
export async function findMicKind(
  track: MediaStreamTrack,
  device: VoiceDeviceKind,
): Promise<{ kind: VoiceMicKind; guessed: boolean; inputs: VoiceMicKind[] }> {
  let mics: MediaDeviceInfo[] = [];
  try {
    const list = await Promise.race([
      navigator.mediaDevices.enumerateDevices(),
      new Promise<MediaDeviceInfo[]>((resolve) => setTimeout(() => resolve([]), LIST_TIMEOUT_MS)),
    ]);
    mics = list.filter((d) => d.kind === 'audioinput');
  } catch { /* the name has to do */ }
  const isAlias = (d: MediaDeviceInfo) => d.deviceId === 'default' || d.deviceId === 'communications';
  const real = mics.filter((d) => !isAlias(d));
  const inputs = real.map((d) => micKind(d.label));

  const named = micKind(track.label);
  if (named !== 'unknown') return { kind: named, guessed: false, inputs };

  const used = track.getSettings?.() ?? {};
  const entry = mics.find((d) => d.deviceId === (used.deviceId || 'default'));
  const group = used.groupId || entry?.groupId;
  const same = real.filter((d) => d === entry || (group && d.groupId === group)).map((d) => micKind(d.label));
  const match = same.find((k) => k !== 'unknown');
  if (match) return { kind: match, guessed: false, inputs };

  // A phone switches to a headset as soon as one is connected. A computer
  // may not, so there it takes a list without a choice.
  if (device !== 'computer' && inputs.includes('headset')) return { kind: 'headset', guessed: true, inputs };
  const kinds = new Set(inputs);
  const [only] = kinds;
  if (kinds.size === 1 && only && only !== 'unknown') return { kind: only, guessed: true, inputs };
  return { kind: 'unknown', guessed: false, inputs };
}
