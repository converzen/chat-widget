type VoiceStatus = 'idle' | 'connecting' | 'connected' | 'failed' | 'stopped';
type VoiceServerEvent = {
    type: 'status';
    stage: 'listening' | 'transcribing' | 'thinking' | 'speaking';
} | {
    type: 'input';
    text: string;
    emotion?: unknown;
} | {
    type: 'response';
    text: string;
    session_id: string;
} | {
    type: 'error';
    message: string;
    code?: string;
} | {
    type: 'duck';
    gain: number;
} | {
    type: 'unduck';
} | {
    type: 'interrupted';
} | {
    type: 'tts_state';
    enabled: boolean;
} | {
    type: 'notice';
    code: 'background_voices' | (string & {});
    message?: string;
};
type VoiceClientMessage = {
    type: 'text_input';
    text: string;
} | {
    type: 'set_tts';
    enabled: boolean;
} | {
    type: 'client_event';
    event: VoiceClientEventName;
    call_ms: number;
    mic?: VoiceMicSettings;
};
type VoiceClientEventName = 'mic_settings' | 'mic_muted' | 'mic_unmuted' | 'mic_ended' | 'page_hidden' | 'page_visible' | 'wake_lock_on' | 'wake_lock_off' | 'wake_lock_failed';
type VoiceMicKind = 'headset' | 'built_in' | 'external' | 'unknown';
type VoiceDeviceKind = 'phone' | 'tablet' | 'computer';
interface VoiceMicSettings {
    device?: VoiceDeviceKind;
    kind?: VoiceMicKind;
    /** `kind` follows only from what is connected, not from the mic in use. */
    guessed?: boolean;
    /** The kinds of all microphones the browser lists. */
    inputs?: VoiceMicKind[];
    echo_cancellation?: boolean;
    noise_suppression?: boolean;
    auto_gain_control?: boolean;
}
interface VoiceAudioProcessing {
    echoCancellation?: boolean;
    noiseSuppression?: boolean;
    autoGainControl?: boolean;
}
interface VoiceSessionCallbacks {
    onStatusChange: (status: VoiceStatus) => void;
    onEvent: (event: VoiceServerEvent) => void;
    onError: (message: string) => void;
    onMicMuted?: (muted: boolean) => void;
    onLog?: (message: string) => void;
}
interface VoiceSessionStartParams {
    baseUrl: string;
    token: string;
    sessionId?: string | null;
    audioElement?: HTMLAudioElement | null;
    tts?: boolean | null;
    mcpResources?: string[];
    accepts?: string[];
    audioProcessing?: VoiceAudioProcessing;
    callbacks: VoiceSessionCallbacks;
}
interface VoiceSessionHandle {
    stop(): void;
    send(message: VoiceClientMessage): boolean;
}
type VoiceSessionFactory = (params: VoiceSessionStartParams) => Promise<VoiceSessionHandle>;

/**
 * Framework-agnostic WebRTC voice session against cvz-chat's
 * POST /api/voice/webrtc/offer. A direct port of cvz-admin's VoiceWebRtcTest
 * harness, reshaped as an injectable factory (VoiceSessionFactory) so the
 * store (core/chatCore.ts) drives it without importing any WebRTC code into
 * the text-only bundle. No Preact here.
 *
 * Flow: getUserMedia -> RTCPeerConnection -> createDataChannel('events') ->
 * createOffer -> POST offer -> setRemoteDescription(answer). The server pushes
 * status/input/response/error and barge-in JSON on the data channel and the
 * spoken replies on the remote track attached to `audioElement`; the widget
 * sends text_input / set_tts control messages back on the same channel.
 *
 * Also the entry for @converzen/chat-widget/voice-session: pass
 * createVoiceSession as `voiceSessionFactory` to createChatCore (core) or
 * useChatCore (react) to give a custom UI voice.
 */

declare function createVoiceSession(params: VoiceSessionStartParams): Promise<VoiceSessionHandle>;

export { type VoiceSessionFactory, type VoiceSessionHandle, type VoiceSessionStartParams, createVoiceSession };
