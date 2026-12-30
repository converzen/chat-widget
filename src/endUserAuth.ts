// End-user identity for accounts using ConverZen's own subscription/credits
// monetization (WidgetConfig.endUserLicensing). Independent of the widget's
// tenant-level auth (apiKey/getToken): this is a *visitor's* own identity
// (magic-link email login), persisted so it survives reloads and lets the
// widget skip straight to using the visitor's purchased balance instead of
// the free-tier rate limit.

import type { ChatPersonaIdentifier, WidgetConfig } from './types';

const AUTH_STORAGE_KEY = 'cvz_end_user_auth_v2';
const LAST_EMAIL_STORAGE_KEY = 'cvz_end_user_last_email';
const PENDING_CHECKOUT_STORAGE_KEY = 'cvz_end_user_pending_checkout_v2';
const PENDING_LOGIN_STORAGE_KEY = 'cvz_end_user_pending_login_v1';

// How long a login link or checkout is waited for, matching the server's own
// limit for one wait request.
const WAIT_LIMIT_MS = 30 * 60 * 1000;

// A magic-link-issued chat JWT is meant to last weeks (see cvz-chat's
// end_user.chat_token_ttl_secs) - treat anything expiring within the next
// 5 minutes as already gone rather than handing it to a request that will
// just get a 401 back.
const EXPIRY_SKEW_SECS = 5 * 60;

export interface EndUserAuth {
  token: string;
  /** Unix seconds, matching cvz-chat's `expires_at`. */
  expiresAt: number;
  email: string;
}

export interface EndUserPlanInfo {
  id: number;
  name: string;
  price_cents: number;
  currency: string;
  kind: 'subscription' | 'topup' | string;
  included_vtokens: number;
}

export interface EndUserStatus {
  email: string;
  subscription_vtokens_remaining: number;
  prepaid_vtokens_balance: number;
  total_vtokens_remaining: number;
  subscription_status: string | null;
  /** Unix seconds - when the current subscription period renews. */
  current_period_end: number | null;
  plan_name: string | null;
}

export type EndUserWaitOutcome =
  | { status: 'verified'; chat_token: string; expires_at: number; email?: string }
  | { status: 'subscribed'; plan_id: number }
  | { status: 'timed_out' }
  | { status: 'aborted' }
  | { status: 'error' };

export interface PendingCheckout {
  pendingId: string;
  planId: number;
}

/** A login whose emailed link hasn't been opened yet - kept so a page that
 *  was reloaded meanwhile still picks up the login. */
export interface PendingLogin {
  pendingId: string;
  /** Empty if the visitor enters it on the account page. */
  email: string;
  /** Date.now() */
  startedAt: number;
}

export interface BaseAuth {
  token: string;
  type: 'apiKey' | 'bearer';
}

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // private mode / disabled storage - just doesn't persist across reloads
  }
}

function clearStorage(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // as above
  }
}

export function isEndUserAuthValid(auth: EndUserAuth | null): auth is EndUserAuth {
  if (!auth) return false;
  return auth.expiresAt - EXPIRY_SKEW_SECS > Date.now() / 1000;
}

function parse<T>(raw: string | null, isValid: (value: Partial<T>) => boolean): T | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<T> | null;
    if (value && isValid(value)) return value as T;
  } catch {
    // corrupted value - treat as absent
  }
  return null;
}

/** A login token belongs to one bot, so several bots on the same site (each
 *  with its own `publicId`/`persona`/`historyKey`) must not share it. */
export interface EndUserStore {
  /** localStorage key of the login, to recognise changes by other tabs. */
  readonly authKey: string;
  loadAuth(): EndUserAuth | null;
  saveAuth(auth: EndUserAuth): void;
  clearAuth(): void;
  /** Like `clearAuth`, but also forgets the address (signing out on purpose). */
  forget(): void;
  loadPendingLogin(): PendingLogin | null;
  savePendingLogin(pending: PendingLogin): void;
  clearPendingLogin(): void;
  loadPendingCheckout(): PendingCheckout | null;
  savePendingCheckout(pending: PendingCheckout): void;
  clearPendingCheckout(): void;
}

export function createEndUserStore(
  config: Pick<WidgetConfig, 'publicId' | 'persona' | 'historyKey'>,
): EndUserStore {
  const scope = JSON.stringify([config.publicId ?? null, config.persona ?? null, config.historyKey ?? null]);
  const authKey = `${AUTH_STORAGE_KEY}:${scope}`;
  const loginKey = `${PENDING_LOGIN_STORAGE_KEY}:${scope}`;
  const checkoutKey = `${PENDING_CHECKOUT_STORAGE_KEY}:${scope}`;
  return {
    authKey,
    loadAuth: () =>
      parse<EndUserAuth>(
        readStorage(authKey),
        (a) => typeof a.token === 'string' && typeof a.expiresAt === 'number' && typeof a.email === 'string',
      ),
    saveAuth(auth) {
      writeStorage(authKey, JSON.stringify(auth));
      writeStorage(LAST_EMAIL_STORAGE_KEY, auth.email);
    },
    // Keeps the last-known email, so logging in again doesn't mean retyping it.
    clearAuth: () => clearStorage(authKey),
    // Address first: other tabs react to the login key and tell by the
    // address whether this was a sign-out (see chatCore's onStorage).
    forget() {
      clearStorage(LAST_EMAIL_STORAGE_KEY);
      clearStorage(authKey);
    },
    loadPendingLogin: () =>
      parse<PendingLogin>(
        readStorage(loginKey),
        (l) =>
          typeof l.pendingId === 'string' &&
          typeof l.email === 'string' &&
          typeof l.startedAt === 'number' &&
          Date.now() - l.startedAt < WAIT_LIMIT_MS,
      ),
    savePendingLogin: (pending) => writeStorage(loginKey, JSON.stringify(pending)),
    clearPendingLogin: () => clearStorage(loginKey),
    loadPendingCheckout: () =>
      parse<PendingCheckout>(
        readStorage(checkoutKey),
        (c) => typeof c.pendingId === 'string' && typeof c.planId === 'number',
      ),
    savePendingCheckout: (pending) => writeStorage(checkoutKey, JSON.stringify(pending)),
    clearPendingCheckout: () => clearStorage(checkoutKey),
  };
}

export function loadLastKnownEmail(): string | null {
  return readStorage(LAST_EMAIL_STORAGE_KEY);
}

function authHeader(auth: BaseAuth): Record<string, string> {
  return auth.type === 'apiKey' ? { 'X-API-Key': auth.token } : { Authorization: `Bearer ${auth.token}` };
}

async function readErrorMessage(res: Response): Promise<string> {
  try {
    const body = await res.json();
    // cvz-chat answers errors with the bare message as a JSON string
    if (body && typeof body === 'string') return body;
    if (body && typeof body.message === 'string') return body.message;
    if (body && typeof body.error === 'string') return body.error;
  } catch {
    // not JSON, or empty body
  }
  return `${res.status} ${res.statusText}`;
}

/** Starts a magic-link login for `email` - uses the widget's existing
 * tenant-level auth (apiKey or getToken bearer), since the visitor has no
 * identity of their own yet. Throws with a user-presentable message on
 * failure (e.g. the 60s resend cooldown's 409). */
export async function startEndUserLogin(
  baseUrl: string,
  auth: BaseAuth,
  email: string,
  persona?: ChatPersonaIdentifier | null,
  language?: string,
  clientId?: string | null,
): Promise<string> {
  const res = await fetch(`${baseUrl}/api/chat/end_user/start_login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...authHeader(auth),
      // Tells the server which browser registers; a getToken token already
      // carries it. Without one the login works, but brings no welcome credit.
      ...(auth.type === 'apiKey' && clientId ? { 'X-Client-Id': clientId } : {}),
    },
    body: JSON.stringify({ email, persona: persona ?? undefined, language }),
  });
  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }
  const data = (await res.json()) as { pending_id: string };
  return data.pending_id;
}

/** The address of ConverZen's account page. With the visitor's own login they
 * are signed in there already and `pendingId` is null; with the site's auth
 * they sign in there, which `pendingId` waits for. */
export async function requestAccountPage(
  baseUrl: string,
  auth: BaseAuth,
  returnUrl: string,
  persona?: ChatPersonaIdentifier | null,
  language?: string,
  clientId?: string | null,
): Promise<{ url: string; pendingId: string | null }> {
  const res = await fetch(`${baseUrl}/api/chat/end_user/account_link`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...authHeader(auth),
      ...(auth.type === 'apiKey' && clientId ? { 'X-Client-Id': clientId } : {}), // see startEndUserLogin
    },
    body: JSON.stringify({ persona: persona ?? undefined, language, return_url: returnUrl }),
  });
  if (!res.ok) {
    throw Object.assign(new Error(await readErrorMessage(res)), { status: res.status });
  }
  const data = (await res.json()) as { url: string; pending_id: string | null };
  return { url: data.url, pendingId: data.pending_id ?? null };
}

/** Resolves once `pendingId` completes (magic-link click, or a checkout) or
 * times out - the backend sends exactly one event then closes the stream.
 * A dropped connection is normal here (a phone suspends the page while its
 * owner is in the mail app): EventSource reconnects by itself and the server
 * answers from its durable record. Only a refused request ends the wait. */
export function waitForEndUserAction(
  baseUrl: string,
  pendingId: string,
  signal?: AbortSignal,
): Promise<EndUserWaitOutcome> {
  return new Promise((resolve) => {
    const source = new EventSource(`${baseUrl}/api/chat/end_user/wait/${encodeURIComponent(pendingId)}`);
    const finish = (outcome: EndUserWaitOutcome) => {
      clearTimeout(limit);
      source.close();
      resolve(outcome); // later calls are no-ops
    };
    const limit = setTimeout(() => finish({ status: 'timed_out' }), WAIT_LIMIT_MS);
    signal?.addEventListener('abort', () => finish({ status: 'aborted' }));
    source.onmessage = (event) => {
      try {
        finish(JSON.parse(event.data) as EndUserWaitOutcome);
      } catch {
        finish({ status: 'error' });
      }
    };
    source.onerror = () => {
      if (source.readyState === EventSource.CLOSED) finish({ status: 'error' });
    };
  });
}

export async function fetchEndUserPlans(baseUrl: string, auth: BaseAuth): Promise<EndUserPlanInfo[]> {
  const res = await fetch(`${baseUrl}/api/chat/end_user/plans`, {
    headers: authHeader(auth),
  });
  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }
  const data = (await res.json()) as { plans: EndUserPlanInfo[] };
  return data.plans;
}

export async function fetchEndUserStatus(baseUrl: string, endUserToken: string): Promise<EndUserStatus> {
  const res = await fetch(`${baseUrl}/api/chat/end_user/me`, {
    headers: { Authorization: `Bearer ${endUserToken}` },
  });
  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }
  return (await res.json()) as EndUserStatus;
}

export async function startEndUserCheckout(
  baseUrl: string,
  endUserToken: string,
  planId: number,
  successUrl: string,
  cancelUrl: string,
): Promise<{ checkoutUrl: string; pendingId: string }> {
  const res = await fetch(`${baseUrl}/api/chat/end_user/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${endUserToken}` },
    body: JSON.stringify({ plan_id: planId, success_url: successUrl, cancel_url: cancelUrl }),
  });
  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }
  const data = (await res.json()) as { checkout_url: string; pending_id: string };
  return { checkoutUrl: data.checkout_url, pendingId: data.pending_id };
}
