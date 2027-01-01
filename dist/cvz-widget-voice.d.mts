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

declare class VoiceWidgetManager {
    private hostElement;
    private root;
    readonly buildId: string;
    init(config: WidgetConfig): void;
    addCards(cards: ChatCard[]): void;
    hide(): void;
}
declare const cvzVoiceWidget: VoiceWidgetManager;
declare global {
    interface Window {
        cvzVoiceWidget: VoiceWidgetManager;
    }
}

export { type AssistantMessageEvent, type ChannelMessage, type ChatCard, type ChatMessage, type ChatPersonaIdentifier, type TokenResponse, type VoiceChange, type VoiceServerEvent, type VoiceStage, type VoiceStatus, type WidgetConfig, type WidgetIcons, type WidgetStyle, cvzVoiceWidget as default };
