import { useEffect, useRef, useState } from 'preact/hooks';
import type { WidgetConfig } from '../types';
import { ChatShell } from '../chatUi';
import { useVoiceChatCore } from './useVoiceChatCore';
import { MicButton, SpeakerToggle, VoiceStagePill } from './VoiceControls';
import { hasVoiceConsent, saveVoiceConsent, VoiceConsentNotice, VoiceRecordingBanner } from './VoiceConsent';

// --- Voice widget ---
// The exact same ChatShell as the text widget, driven by a voice-enabled
// adapter, plus a mic button and speaker toggle (left of the text field),
// a stage pill (header), and the hidden <audio> the
// inbound remote track plays through. While a voice session is connected,
// typed messages go over it too (spoken answer, interrupts a reply); without
// one they flow over SSE. Both share one conversation (see core/chatCore.ts).

interface VoiceAppProps {
  config: WidgetConfig;
}

const VoiceApp = ({ config }: VoiceAppProps) => {
  const core = useVoiceChatCore(config);
  const audioRef = useRef<HTMLAudioElement>(null);

  const active = core.voiceStatus === 'connecting' || core.voiceStatus === 'connected';
  // Spoken replies: what the running session reports, else the visitor's
  // choice for the next one (unset = on, the persona default for voice).
  const speaking =
    core.voiceStatus === 'connected' && core.voiceTts !== null ? core.voiceTts : (core.voiceTtsPref ?? true);

  const consent = config.voiceConsent;
  const [askConsent, setAskConsent] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const starting = useRef(false);

  // The only way into a voice session: while cvz-chat records calls, it asks
  // instead of starting without agreement.
  const startVoice = async () => {
    if (starting.current) return;
    starting.current = true;
    try {
      const records = !!consent && (await core.recordsVoice());
      setRecorded(records);
      if (consent && records && !hasVoiceConsent(consent)) setAskConsent(true);
      else await core.startVoice(audioRef.current);
    } finally {
      starting.current = false;
    }
  };

  const acceptConsent = () => {
    if (!consent) return;
    saveVoiceConsent(consent);
    setAskConsent(false);
    void core.startVoice(audioRef.current);
  };

  const toggleVoice = () => {
    if (active) core.stopVoice();
    else void startVoice();
  };

  // Optional: open a voice session as soon as the panel is opened.
  const autoStarted = useRef(false);
  useEffect(() => {
    if (!config.voiceAutoStart) return;
    if (core.isOpen && !autoStarted.current && core.voiceStatus === 'idle') {
      autoStarted.current = true;
      void startVoice();
    }
    if (!core.isOpen) autoStarted.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [core.isOpen, config.voiceAutoStart]);

  return (
    <ChatShell
      config={config}
      core={core}
      headerAccessory={
        <VoiceStagePill
          status={core.voiceStatus}
          stage={core.voiceStage}
          darkMode={config.darkMode}
          error={core.voiceError}
          micMuted={core.voiceMicMuted}
        />
      }
      inputAccessory={
        <>
          <MicButton
            active={active}
            connecting={core.voiceStatus === 'connecting'}
            onClick={toggleVoice}
            label={config.voiceButtonLabel}
            darkMode={config.darkMode}
          />
          <SpeakerToggle
            enabled={speaking}
            onToggle={() => core.setVoiceTts(!speaking)}
            disabled={core.voiceStatus === 'connecting'}
            muteLabel={config.voiceMuteLabel}
            unmuteLabel={config.voiceUnmuteLabel}
            darkMode={config.darkMode}
          />
        </>
      }
      inputNotice={
        consent && recorded && active ? (
          <VoiceRecordingBanner text={consent.recordingLabel} darkMode={config.darkMode} />
        ) : consent && askConsent ? (
          <VoiceConsentNotice
            consent={consent}
            onAccept={acceptConsent}
            onCancel={() => setAskConsent(false)}
            darkMode={config.darkMode}
          />
        ) : null
      }
      footer={<audio ref={audioRef} autoPlay style={{ display: 'none' }} />}
    />
  );
};

export default VoiceApp;
