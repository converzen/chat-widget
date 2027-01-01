/**
 * Real React hook for @converzen/chat-widget/react - built on React's own
 * useSyncExternalStore (React 18+), so this works natively in Next.js and
 * any other React-based framework. No Preact anywhere in this file or its
 * dependency tree.
 *
 * Must be called from a Client Component - createChatCore touches
 * localStorage/fetch streaming/DOM, none of which exist during SSR. The
 * getServerSnapshot below exists only to give React's initial server-render
 * pass (which Next.js's App Router still does even for Client Components) a
 * safe, stable value to hydrate from.
 *
 * IMPORTANT: `config` must be a stable reference across renders (memoize it
 * with useMemo, or define it outside the component) - a new object literal
 * on every render creates a brand-new store every render, discarding all
 * chat state. This is the same footgun as any `useEffect(fn, [config])`
 * dependency array.
 */

import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { createChatCore, type ChatCoreOptions, type ChatCoreState, type ChatCoreStore } from '../core/chatCore';
import type { WidgetConfig } from '../types';

export type UseChatCoreResult = ChatCoreState & Omit<ChatCoreStore, 'getState' | 'subscribe'>;

const SERVER_SNAPSHOT: ChatCoreState = {
  messages: [],
  sessionId: null,
  isOpen: false,
  isLoading: false,
  isStreaming: false,
  streamingMessage: '',
  thinkingMessage: '',
  activeToolCall: null,
  captchaPending: false,
  endUserAuth: null,
  showAuthNudge: false,
  voiceStatus: 'idle',
  voiceStage: 'idle',
  voiceError: null,
  voiceMicMuted: false,
  voiceTts: null,
  voiceTtsPref: null,
};

/**
 * `options.voiceSessionFactory` enables voice (startVoice/stopVoice/
 * setVoiceTts); without it those actions are no-ops, as in the text-only
 * widget. Pass `createVoiceSession` from '@converzen/chat-widget/voice-session'
 * (a separate entry, so text-only apps never bundle the WebRTC code).
 */
export function useChatCore(config: WidgetConfig, options: ChatCoreOptions = {}): UseChatCoreResult {
  const { voiceSessionFactory } = options;
  const store = useMemo(
    () => createChatCore(config, { voiceSessionFactory }),
    [config, voiceSessionFactory],
  );
  const state = useSyncExternalStore(store.subscribe, store.getState, () => SERVER_SNAPSHOT);

  // Stop a still-streaming reply when this store is dropped (unmount, or a
  // new config).
  useEffect(() => () => store.dispose(), [store]);

  return {
    ...state,
    sendMessage: store.sendMessage,
    open: store.open,
    close: store.close,
    clearHistory: store.clearHistory,
    authenticateEndUser: store.authenticateEndUser,
    deauthenticateEndUser: store.deauthenticateEndUser,
    signOutEndUser: store.signOutEndUser,
    loginEndUser: store.loginEndUser,
    openAccountPage: store.openAccountPage,
    dismissAuthNudge: store.dismissAuthNudge,
    getTenantAuthToken: store.getTenantAuthToken,
    setCaptchaContainer: store.setCaptchaContainer,
    addCards: store.addCards,
    startVoice: store.startVoice,
    stopVoice: store.stopVoice,
    setVoiceTts: store.setVoiceTts,
    recordsVoice: store.recordsVoice,
    isFinalizingRef: store.isFinalizingRef,
    dispose: store.dispose,
  };
}
