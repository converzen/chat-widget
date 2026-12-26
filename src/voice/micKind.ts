import type { VoiceMicKind } from '../types';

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
