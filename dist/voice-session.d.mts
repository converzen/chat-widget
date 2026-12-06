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
};
type VoiceClientMessage = {
    type: 'text_input';
    text: string;
} | {
    type: 'set_tts';
    enabled: boolean;
};
interface VoiceSessionCallbacks {
    onStatusChange: (status: VoiceStatus) => void;
    onEvent: (event: VoiceServerEvent) => void;
    onError: (message: string) => void;
    onLog?: (message: string) => void;
}
interface VoiceSessionStartParams {
    baseUrl: string;
    token: string;
    sessionId?: string | null;
    audioElement?: HTMLAudioElement | null;
    tts?: boolean | null;
    mcpResources?: string[];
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
