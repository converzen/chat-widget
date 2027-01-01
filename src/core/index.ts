/**
 * @converzen/chat-widget/core - the framework-agnostic chat state machine
 * and its non-UI dependencies. No Preact, no React, no JSX - safe to import
 * from anywhere, including to build an adapter for a UI framework other
 * than the ones this package ships adapters for (see ../react/index.ts).
 */

export { createChatCore, sanitizeCards, type ChatCoreState, type ChatCoreStore, type ChatCoreOptions } from './chatCore';
export type { VoiceStatus, VoiceStage, VoiceServerEvent, VoiceClientMessage, VoiceClientEventName, VoiceMicSettings, VoiceAudioProcessing, VoiceConsent, VoiceSessionCallbacks, VoiceSessionStartParams, VoiceSessionHandle, VoiceSessionFactory } from '../types';
export type { WidgetConfig, WidgetStyle, WidgetIcons, TokenResponse, ChatMessage, ChatPersonaIdentifier, ChatCard, AssistantMessageEvent, ChannelMessage, VoiceChange } from '../types';
export type { CaptchaMount } from '../clientId';
export type { EndUserAuth, EndUserWaitOutcome } from '../endUserAuth';
export type { EndUserLabels } from '../endUserLabels';
export { getPositionStyles, getDialogSize, getFrameColor, getButtonColors, DIALOG_MAX_WIDTH, DIALOG_MAX_HEIGHT } from '../styleHelpers';
