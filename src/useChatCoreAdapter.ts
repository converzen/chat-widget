/**
 * Preact adapter used only by the default widget's own App.tsx - the
 * default entry's bundle already aliases react/react-dom to preact/compat
 * (see tsup.config.ts, for react-markdown), and preact/compat re-exports
 * preact/hooks plus its own useSyncExternalStore, so this is the exact same
 * shape as ../react/useChatCore.ts, just sourced from preact/compat instead
 * of react. Not part of the public package surface.
 */

import { useEffect, useMemo, useSyncExternalStore } from 'preact/compat';
import { createChatCore, type ChatCoreState, type ChatCoreStore } from './core/chatCore';
import type { WidgetConfig } from './types';

export type ChatCoreAdapterResult = ChatCoreState & Omit<ChatCoreStore, 'getState' | 'subscribe'>;

// The default widget's live store, so WidgetManager (window.cvzWidget) can
// reach it for imperative calls like addCards() - the store itself is
// created inside the Preact tree. At most one default widget is mounted at
// a time (WidgetManager.init refuses a second).
let mountedStore: ChatCoreStore | null = null;

export function getMountedStore(): ChatCoreStore | null {
  return mountedStore;
}

export function useChatCoreAdapter(config: WidgetConfig): ChatCoreAdapterResult {
  const store = useMemo(() => createChatCore(config), [config]);
  // No getServerSnapshot here - preact/compat's shim (unlike React's real
  // useSyncExternalStore) only ever runs client-side, no SSR concept to
  // reconcile against, which is fine: the default widget only ever mounts
  // client-side via WidgetManager.init() in the first place.
  const state = useSyncExternalStore(store.subscribe, store.getState);

  // Stop a still-streaming reply when this store is dropped (unmount, or a
  // new config).
  useEffect(() => {
    mountedStore = store;
    return () => {
      if (mountedStore === store) mountedStore = null;
      store.dispose();
    };
  }, [store]);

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
