interface EndUserLabels {
    /** Header button and link while nobody is logged in. */
    signIn: string;
    /** Header button while logged in, and the panel's title. */
    account: string;
    /** Limit reached, not logged in. */
    limitReached: string;
    /** Limit reached although logged in: the balance is used up. */
    balanceUsedUp: string;
    emailIntro: string;
    emailPlaceholder: string;
    invalidEmail: string;
    sendLink: string;
    /** {seconds} */
    resendWait: string;
    checkEmail: string;
    /** {email} */
    linkSent: string;
    linkExpired: string;
    loginFailed: string;
    /** {email} */
    signedInAs: string;
    loadingBalance: string;
    /** {tokens} */
    tokensLeft: string;
    /** {plan} */
    plan: string;
    /** {date} */
    renews: string;
    /** Shown with an empty balance when the account sells no plans. */
    noBalance: string;
    buyMore: string;
    buy: string;
    redirecting: string;
    /** {price} */
    perPeriod: string;
    /** {tokens} */
    planTokens: string;
    /** Button to the account page (endUserLicensing: 'page'), while signed in. */
    accountPage: string;
    /** Same mode, not signed in: above the sign-in button. */
    accountPageIntro: string;
    /** ... and once the page has been opened. */
    accountPageOpened: string;
    differentEmail: string;
    signOut: string;
    /** Under the sign-out button. */
    signOutHint: string;
    back: string;
    close: string;
}

interface ChatMessage {
    content: string;
    role: 'USER' | 'ASSISTANT' | 'SYSTEM';
    createdAt: string;
    sources?: string[];
    cards?: ChatCard[];
    interrupted?: boolean;
}
interface ChatCard {
    title: string;
    url: string;
    description?: string;
    imageUrl?: string;
    merchant?: string;
    sponsored?: boolean;
}
interface AssistantMessageEvent {
    question: string;
    answer: string;
    sessionId: string;
}
interface ChatPersonaIdentifier {
    alias?: string;
    persona_id?: number;
    version_tag?: string;
}
type VoiceStatus = 'idle' | 'connecting' | 'connected' | 'failed' | 'stopped';
type VoiceStage = 'idle' | 'listening' | 'transcribing' | 'thinking' | 'speaking';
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
/** The question asked before the first voice session, in the page's language. */
interface VoiceConsent {
    /** Change it with the substance of `text`, and everyone is asked again. */
    version: string;
    title: string;
    text: string;
    acceptLabel: string;
    cancelLabel: string;
    /** Shown for as long as a voice session is running. */
    recordingLabel: string;
    privacyUrl?: string;
    privacyLabel?: string;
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
interface TokenResponse {
    token: string;
    expiresAt?: number;
    expires_at?: number;
}
interface WidgetStyle {
    position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | {
        bottom?: string;
        top?: string;
        left?: string;
        right?: string;
    };
    dialogSize?: 'small' | 'medium' | 'large' | {
        width: number;
        height: number;
    };
    frameColor?: string;
    buttonColor?: {
        normal?: string;
        hover?: string;
        open?: string;
    };
}
interface WidgetIcons {
    launcher?: string;
    close?: string;
    send?: string;
    clear?: string;
}
/** A message from cvz-chat on the message channel (see README). */
interface ChannelMessage {
    v: 1;
    /** Grows with every message of the conversation. */
    id: string;
    /** `cvz`: ConverZen's own. `custom`: from one of your plugins. */
    ns: 'cvz' | 'custom';
    /** The tool that sent it. */
    source: string;
    /** e.g. `timer.set` */
    type: string;
    payload: Record<string, unknown>;
    /** How long ago it was sent: more than a moment after a lost connection. */
    age_ms: number;
}
/** What `onVoiceChange` gets. */
interface VoiceChange {
    /** A voice call is running. */
    active: boolean;
    /** ... and its replies are spoken. */
    speaking: boolean;
}
interface WidgetConfig {
    apiKey?: string;
    getToken?: (clientId: string | null) => Promise<string | TokenResponse>;
    persistMessages?: boolean;
    historyKey?: string;
    headerMsg?: string;
    subheaderMsg?: string;
    initialGreeting?: string;
    promptPlaceholder?: string;
    chatUrl?: string;
    publicId?: string;
    persona?: string | ChatPersonaIdentifier;
    darkMode?: boolean;
    style?: WidgetStyle;
    icons?: WidgetIcons;
    enableMarkdown?: boolean;
    endUserLicensing?: boolean | 'page';
    endUserLabels?: Partial<EndUserLabels>;
    locale?: string;
    onSaveMessages?: (sessionId: string, messages: ChatMessage[]) => Promise<void>;
    onLoadMessages?: () => Promise<{
        sessionId: string;
        messages: ChatMessage[];
    }>;
    extraContext?: Record<string, unknown>;
    autoOpen?: boolean;
    onUserMessage?: (event: {
        question: string;
        sessionId: string | null;
    }) => void;
    onAssistantMessage?: (event: AssistantMessageEvent) => ChatCard[] | void | Promise<ChatCard[] | void>;
    messageTypes?: string[];
    onMessage?: (message: ChannelMessage) => void;
    sponsoredLabel?: string;
    voiceButtonLabel?: string;
    voiceAutoStart?: boolean;
    voiceInterruptedLabel?: string;
    voiceMuteLabel?: string;
    voiceUnmuteLabel?: string;
    voiceMicMutedLabel?: string;
    voiceBackgroundVoicesLabel?: string;
    voiceAudioProcessing?: VoiceAudioProcessing;
    voiceConsent?: VoiceConsent;
    onVoiceChange?: (change: VoiceChange) => void;
}

interface EndUserAuth {
    token: string;
    /** Unix seconds, matching cvz-chat's `expires_at`. */
    expiresAt: number;
    email: string;
}
type EndUserWaitOutcome = {
    status: 'verified';
    chat_token: string;
    expires_at: number;
    email?: string;
} | {
    status: 'subscribed';
    plan_id: number;
} | {
    status: 'timed_out';
} | {
    status: 'aborted';
} | {
    status: 'error';
};

/**
 * Framework-agnostic chat state machine - auth/session/streaming logic only,
 * no rendering. This is what used to live inline in App.tsx's Preact hooks;
 * it's been moved here verbatim (not rewritten) so any UI framework can
 * drive it via a thin adapter (see ../react/useChatCore.ts for the React
 * one, App.tsx for the Preact one used by the default widget).
 *
 * Shape is deliberately the same as a Zustand vanilla store / Redux store:
 * getState() + subscribe() + action methods. getState() MUST return the
 * same object reference until something actually changes - React's
 * useSyncExternalStore (and similar patterns in other frameworks) will
 * infinite-loop otherwise.
 */

/**
 * Keeps only well-formed cards (non-empty title, http(s) url), normalized to
 * plain data - whatever a host hands in, the presentation only ever sees
 * these fields. Exported for tests and alternative presentations.
 */
declare function sanitizeCards(input: unknown): ChatCard[];
interface ChatCoreState {
    messages: ChatMessage[];
    sessionId: string | null;
    isOpen: boolean;
    isLoading: boolean;
    isStreaming: boolean;
    streamingMessage: string;
    thinkingMessage: string;
    activeToolCall: string | null;
    captchaPending: boolean;
    /** Only meaningful when config.endUserLicensing is set. */
    endUserAuth: EndUserAuth | null;
    showAuthNudge: boolean;
    /** Voice connection state. Always 'idle' in the text-only build (no voice
     *  session factory is injected, so startVoice is a no-op). */
    voiceStatus: VoiceStatus;
    /** Which turn phase the voice server last reported. */
    voiceStage: VoiceStage;
    /** Last voice error, surfaced to the presentation; cleared on each start. */
    voiceError: string | null;
    /** The device has muted the microphone of the running call. */
    voiceMicMuted: boolean;
    /** Whether the voice session speaks its replies, as the server last
     *  reported (`tts_state`); null while no session is connected. */
    voiceTts: boolean | null;
    /** The visitor's own speech choice (the speaker toggle), sent with the
     *  next session's offer and kept across sessions; null = persona default.
     *  State (not a local) so the toggle can show it while no session runs. */
    voiceTtsPref: boolean | null;
}
interface ChatCoreStore {
    getState(): ChatCoreState;
    subscribe(listener: () => void): () => void;
    sendMessage(text: string): Promise<void>;
    /** Also kicks off client-id resolution - see the comment at its call site
     *  in App.tsx's launcher button for why that's deferred to here rather
     *  than mount. */
    open(): void;
    close(): void;
    /** Just clears - a confirm-before-clear prompt is a presentation concern. */
    clearHistory(): Promise<void>;
    authenticateEndUser(auth: EndUserAuth): void;
    deauthenticateEndUser(): void;
    /** Signs the visitor out for good: ends a call, clears the conversation and
     *  forgets the address. Their tokens stay in their account. */
    signOutEndUser(): void;
    /** Emails a login link to `email` and resolves once it was opened
     *  ('verified' - the visitor is logged in then) or the wait ended.
     *  `onLinkSent` fires when the email is on its way. Rejects with a
     *  message to show if the request itself is refused. */
    loginEndUser(email: string, onLinkSent?: () => void): Promise<EndUserWaitOutcome['status']>;
    /** Opens the account page in a new tab. Call it right in the click handler,
     *  or the browser blocks the tab. With `signedIn` the visitor's login is
     *  handed over ('opened'); otherwise they sign in there, and the promise
     *  resolves like `loginEndUser`'s. Rejects with a message to show. */
    openAccountPage(signedIn: boolean, onOpened?: () => void): Promise<EndUserWaitOutcome['status'] | 'opened'>;
    /** The visitor has tokens again: takes back the "used up" notice. */
    dismissAuthNudge(): void;
    /** Exposed for EndUserAuthModal's getBaseAuth prop - the widget's own
     *  tenant-level auth, independent of any end-user identity. */
    getTenantAuthToken(forceRefresh?: boolean): Promise<{
        token: string;
        type: 'apiKey' | 'bearer';
    }>;
    /** Presentation calls this (e.g. from a ref callback) once it has a real
     *  DOM node for a CAPTCHA challenge to render into. */
    setCaptchaContainer(el: HTMLElement | null): void;
    /** Mutable flag, not part of reactive state - see its one read site in the
     *  default presentation for why (suppresses a one-frame flicker between
     *  the streaming bubble and the finalized message). */
    isFinalizingRef: {
        current: boolean;
    };
    /** Attaches cards to the latest assistant message (replacing any it had)
     *  and persists them - the imperative counterpart to returning cards from
     *  config.onAssistantMessage. Invalid cards are dropped. */
    addCards(cards: ChatCard[]): void;
    /** Starts a voice session (WebRTC), wiring its transcript/response/error
     *  events into this same conversation (shared messages + sessionId). No-op
     *  in the text-only build (no session factory injected). `audioElement` is
     *  where the inbound remote track (the spoken replies) is attached. */
    startVoice(audioElement: HTMLAudioElement | null): Promise<void>;
    /** Tears down the active voice session, if any. */
    stopVoice(): void;
    /** Mute / unmute spoken replies. Applies to the running voice session
     *  (cutting off a reply being spoken) and is remembered for the next one. */
    setVoiceTts(enabled: boolean): void;
    /** Whether cvz-chat records voice calls, so that the visitor has to agree
     *  first. Also true if that can't be found out. */
    recordsVoice(): Promise<boolean>;
    /** Aborts any in-flight stream and drops pending frame callbacks - call
     *  when the presentation unmounts (e.g. WidgetManager.hide() before a
     *  re-init with a different persona), so a reply still streaming for the
     *  old config doesn't keep running in the background. */
    dispose(): void;
}
/** Non-serializable dependencies injected at store-creation time. The voice
 *  session factory is passed only by the voice build (src/voice/*), so the
 *  text-only bundle never references any WebRTC code and esbuild drops it. */
interface ChatCoreOptions {
    voiceSessionFactory?: VoiceSessionFactory;
}
declare function createChatCore(config: WidgetConfig, options?: ChatCoreOptions): ChatCoreStore;

/**
 * Lets a caller (App.tsx) give the captcha flow a real, visible place in its
 * own UI to render into, and know when to show/hide it. Turnstile is the
 * only provider that uses `getContainer` - it needs an actual container
 * element to render into, unlike reCAPTCHA v3's containerless `execute()`.
 * A hidden or off-screen container measurably hurts Turnstile's own
 * bot-likelihood scoring (confirmed live: 0 solves out of 24 challenges run
 * off-screen) - Cloudflare's challenge appears to weigh whether it ran
 * somewhere a real visitor could ever actually see it.
 */
interface CaptchaMount {
    /** Returns the live DOM node to render into, or `null` if not ready yet. */
    getContainer?: () => HTMLElement | null;
    /** `true` right before rendering a challenge into that container, `false` once it resolves (token or error) - drives showing/hiding UI around it. */
    onPending?: (pending: boolean) => void;
}
declare global {
    interface Window {
        grecaptcha?: {
            ready: (callback: () => void) => void;
            execute: (siteKey: string, options: {
                action: string;
            }) => Promise<string>;
        };
        turnstile?: {
            render: (container: HTMLElement, options: {
                sitekey: string;
                action?: string;
                size?: 'normal' | 'compact' | 'flexible';
                callback: (token: string) => void;
                'error-callback'?: (error: unknown) => void;
            }) => string;
            remove: (widgetId: string) => void;
        };
    }
}

/**
 * WidgetStyle -> inline-style-object resolution, framework-agnostic (a plain
 * object structurally compatible with both React's and Preact's style prop
 * types - no framework import here on purpose, so a React presentation can
 * use these without pulling in preact/compat's CSSProperties).
 */

type StyleObject = Record<string, string | number>;
declare const DIALOG_MAX_WIDTH = "calc(100vw - 2rem)";
declare const DIALOG_MAX_HEIGHT = "calc(100dvh - 8rem)";
declare const getPositionStyles: (style?: WidgetStyle) => StyleObject;
declare const getDialogSize: (style?: WidgetStyle) => StyleObject;
declare const getFrameColor: (style?: WidgetStyle) => string;
declare const getButtonColors: (style?: WidgetStyle, isOpen?: boolean) => StyleObject;

export { type AssistantMessageEvent, type CaptchaMount, type ChannelMessage, type ChatCard, type ChatCoreOptions, type ChatCoreState, type ChatCoreStore, type ChatMessage, type ChatPersonaIdentifier, DIALOG_MAX_HEIGHT, DIALOG_MAX_WIDTH, type EndUserAuth, type EndUserLabels, type EndUserWaitOutcome, type TokenResponse, type VoiceAudioProcessing, type VoiceChange, type VoiceClientEventName, type VoiceClientMessage, type VoiceConsent, type VoiceMicSettings, type VoiceServerEvent, type VoiceSessionCallbacks, type VoiceSessionFactory, type VoiceSessionHandle, type VoiceSessionStartParams, type VoiceStage, type VoiceStatus, type WidgetConfig, type WidgetIcons, type WidgetStyle, createChatCore, getButtonColors, getDialogSize, getFrameColor, getPositionStyles, sanitizeCards };
