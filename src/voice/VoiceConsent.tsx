/**
 * Agreement to being recorded (WidgetConfig.voiceConsent): no voice session
 * starts without it. Asked once per browser, and again when the host changes
 * `version`. While a session runs, a line above the input says it is recorded.
 */

import type { VoiceConsent } from '../types';

const STORAGE_KEY = 'cvz_voice_consent';

export function hasVoiceConsent(consent: VoiceConsent): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === consent.version;
  } catch {
    return false; // storage blocked: ask every time
  }
}

export function saveVoiceConsent(consent: VoiceConsent): void {
  try {
    localStorage.setItem(STORAGE_KEY, consent.version);
  } catch {
    // as above
  }
}

export const VoiceConsentNotice = ({
  consent,
  onAccept,
  onCancel,
  darkMode,
}: {
  consent: VoiceConsent;
  onAccept: () => void;
  onCancel: () => void;
  darkMode?: boolean;
}) => (
  <div
    role="dialog"
    aria-label={consent.title}
    className={`cvz-px-4 cvz-py-3 cvz-text-sm cvz-border-t cvz-overflow-y-auto cvz-shrink-0 ${
      darkMode
        ? 'cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100'
        : 'cvz-bg-amber-50 cvz-border-amber-200 cvz-text-gray-800'
    }`}
    style={{ maxHeight: '60%' }}
  >
    <p className="cvz-font-semibold">{consent.title}</p>
    <p className="cvz-mt-1">{consent.text}</p>
    {consent.privacyUrl && (
      <p className="cvz-mt-1">
        <a href={consent.privacyUrl} target="_blank" rel="noopener" className="cvz-underline">
          {consent.privacyLabel || 'Privacy policy'}
        </a>
      </p>
    )}
    <div className="cvz-mt-3 cvz-flex cvz-gap-2">
      <button
        type="button"
        onClick={onAccept}
        className="cvz-px-4 cvz-py-2 cvz-rounded-full cvz-font-medium cvz-bg-blue-600 cvz-text-white hover:cvz-bg-blue-700"
      >
        {consent.acceptLabel}
      </button>
      <button
        type="button"
        onClick={onCancel}
        className={`cvz-px-4 cvz-py-2 cvz-rounded-full cvz-font-medium ${
          darkMode ? 'cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600' : 'cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200'
        }`}
      >
        {consent.cancelLabel}
      </button>
    </div>
  </div>
);

export const VoiceRecordingBanner = ({ text, darkMode }: { text: string; darkMode?: boolean }) => (
  <div
    role="status"
    className={`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-gap-2 cvz-shrink-0 ${
      darkMode ? 'cvz-bg-gray-800 cvz-text-gray-100' : 'cvz-bg-amber-50 cvz-text-gray-800'
    }`}
  >
    <span className="cvz-w-2 cvz-h-2 cvz-rounded-full cvz-bg-red-600 cvz-animate-pulse cvz-shrink-0" />
    <span>{text}</span>
  </div>
);
