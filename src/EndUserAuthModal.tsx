import { useEffect, useState } from 'preact/hooks';
import {
  EndUserAuth,
  EndUserPlanInfo,
  EndUserStatus,
  EndUserWaitOutcome,
  PendingCheckout,
  fetchEndUserPlans,
  fetchEndUserStatus,
  startEndUserCheckout,
} from './endUserAuth';
import { EndUserLabels, fillLabel } from './endUserLabels';

const RESEND_COOLDOWN_MS = 60 * 1000;

type View = 'email' | 'waiting' | 'plans' | 'status';

interface EndUserAuthModalProps {
  open: boolean;
  onClose: () => void;
  darkMode?: boolean;
  baseUrl: string;
  labels: EndUserLabels;
  locale?: string;
  endUserAuth: EndUserAuth | null;
  /** ChatCoreStore.loginEndUser */
  login: (email: string, onLinkSent?: () => void) => Promise<EndUserWaitOutcome['status']>;
  onSignOut: () => void;
  /** ChatCoreStore.openAccountPage, if signing in and buying happen there. */
  openAccountPage?: (signedIn: boolean, onOpened?: () => void) => Promise<EndUserWaitOutcome['status'] | 'opened'>;
  onHasTokens: () => void;
  savePendingCheckout: (pending: PendingCheckout) => void;
  /** Prefills the email step for a visitor who has logged in before on this
   * browser but whose token has since expired/been cleared. */
  initialEmail?: string;
}

function formatPrice(cents: number, currency: string, locale?: string): string {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency: currency.toUpperCase() }).format(cents / 100);
  } catch {
    return `${(cents / 100).toFixed(2)} ${currency.toUpperCase()}`;
  }
}

function formatRenewal(unixSeconds: number, locale?: string): string {
  return new Date(unixSeconds * 1000).toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' });
}

function errorText(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export const EndUserAuthModal = ({ open, onClose, darkMode, baseUrl, labels, locale, endUserAuth, login, onSignOut, openAccountPage, onHasTokens, savePendingCheckout, initialEmail }: EndUserAuthModalProps) => {
  const [view, setView] = useState<View>('email');
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [status, setStatus] = useState<EndUserStatus | null>(null);
  const [plans, setPlans] = useState<EndUserPlanInfo[]>([]);
  const [buyingPlanId, setBuyingPlanId] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());

  const token = endUserAuth?.token;

  // Whenever the modal opens, or the login completes while it is open (also
  // one picked up again after a reload): logged-in visitors see their
  // balance, everyone else starts at the email step.
  useEffect(() => {
    if (!open) return;
    setErrorMessage(null);
    if (!endUserAuth || !token) {
      setEmail(initialEmail ?? '');
      setView((v) => (v === 'waiting' ? v : 'email'));
      return;
    }
    let stale = false;
    setEmail(endUserAuth.email);
    setView('status');
    setStatus(null);
    const loadStatus = () => {
      fetchEndUserStatus(baseUrl, token)
        .then((s) => {
          if (stale) return;
          setStatus(s);
          if (s.total_vtokens_remaining > 0) onHasTokens();
        })
        .catch((e) => !stale && setErrorMessage(errorText(e)));
    };
    loadStatus();
    if (openAccountPage) {
      // back from the account page, maybe with new tokens
      const onVisible = () => document.visibilityState === 'visible' && loadStatus();
      document.addEventListener('visibilitychange', onVisible);
      return () => {
        stale = true;
        document.removeEventListener('visibilitychange', onVisible);
      };
    }
    // Without plans on sale there is nothing to buy, so no button for it.
    fetchEndUserPlans(baseUrl, { token, type: 'bearer' })
      .then((p) => !stale && setPlans(p))
      .catch(() => !stale && setPlans([]));
    return () => {
      stale = true;
    };
  }, [open, token]);

  // Drives the resend-cooldown countdown display.
  useEffect(() => {
    if (cooldownUntil <= Date.now()) return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [cooldownUntil]);

  if (!open) return null;

  const cooldownRemainingSecs = Math.max(0, Math.ceil((cooldownUntil - now) / 1000));

  const runLogin = () => {
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setErrorMessage(labels.invalidEmail);
      return;
    }
    void followLogin(() =>
      login(trimmed, () => {
        setNow(Date.now());
        setCooldownUntil(Date.now() + RESEND_COOLDOWN_MS);
        setView('waiting');
      }),
    );
  };

  const followLogin = async (start: () => Promise<EndUserWaitOutcome['status'] | 'opened'>) => {
    setErrorMessage(null);
    try {
      const outcome = await start();
      if (outcome === 'verified') {
        // Usually the effect above already did this; not when the same
        // address logged in again from the email step.
        setView('status');
      } else if (outcome === 'timed_out') {
        setErrorMessage(labels.linkExpired);
        setView('email');
      } else if (outcome !== 'aborted' && outcome !== 'opened') {
        setErrorMessage(labels.loginFailed);
        setView('email');
      }
    } catch (e) {
      setErrorMessage(errorText(e));
      setView('email');
    }
  };

  const manageAccount = async () => {
    setErrorMessage(null);
    try {
      await openAccountPage?.(true);
    } catch (e) {
      setErrorMessage(errorText(e));
    }
  };

  const buyPlan = async (plan: EndUserPlanInfo) => {
    if (!endUserAuth) return;
    setErrorMessage(null);
    setBuyingPlanId(plan.id);
    try {
      const currentUrl = window.location.href;
      const { checkoutUrl, pendingId } = await startEndUserCheckout(baseUrl, endUserAuth.token, plan.id, currentUrl, currentUrl);
      savePendingCheckout({ pendingId, planId: plan.id });
      window.location.href = checkoutUrl;
    } catch (e) {
      setErrorMessage(errorText(e));
      setBuyingPlanId(null);
    }
  };

  const textClass = darkMode ? 'cvz-text-gray-100' : 'cvz-text-gray-800';
  const subTextClass = darkMode ? 'cvz-text-gray-400' : 'cvz-text-gray-500';
  const panelClass = darkMode ? 'cvz-bg-gray-800' : 'cvz-bg-white';
  const inputClass = darkMode
    ? 'cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100'
    : 'cvz-bg-white cvz-border-gray-300 cvz-text-gray-800';
  const primaryButtonClass = 'cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed';

  return (
    <div className="cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col">
      <div className={`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${panelClass}`}>
        <div className="cvz-flex cvz-justify-between cvz-items-start">
          <h3 className={`cvz-font-bold cvz-text-lg ${textClass}`}>{labels.account}</h3>
          <button
            onClick={onClose}
            className={`cvz-p-1 cvz-rounded-md ${darkMode ? 'cvz-text-gray-400 hover:cvz-text-white' : 'cvz-text-gray-400 hover:cvz-text-gray-700'}`}
            title={labels.close}
          >
            ✕
          </button>
        </div>

        {errorMessage && (
          <p className="cvz-text-sm cvz-text-red-500">{errorMessage}</p>
        )}

        {view === 'email' && openAccountPage && (
          <div className="cvz-flex cvz-flex-col cvz-gap-3">
            <p className={`cvz-text-sm ${subTextClass}`}>{labels.accountPageIntro}</p>
            <button
              onClick={() => void followLogin(() => openAccountPage(false, () => setView('waiting')))}
              className={`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${primaryButtonClass}`}
            >
              {labels.signIn}
            </button>
          </div>
        )}

        {view === 'email' && !openAccountPage && (
          <div className="cvz-flex cvz-flex-col cvz-gap-3">
            <p className={`cvz-text-sm ${subTextClass}`}>
              {labels.emailIntro}
            </p>
            <input
              type="email"
              value={email}
              onInput={(e) => setEmail((e.target as HTMLInputElement).value)}
              placeholder={labels.emailPlaceholder}
              className={`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${inputClass}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter') runLogin();
              }}
            />
            <button
              onClick={runLogin}
              disabled={cooldownRemainingSecs > 0}
              className={`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${primaryButtonClass}`}
            >
              {cooldownRemainingSecs > 0 ? fillLabel(labels.resendWait, { seconds: cooldownRemainingSecs }) : labels.sendLink}
            </button>
          </div>
        )}

        {view === 'waiting' && (
          <div className="cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center">
            {openAccountPage ? (
              <p className={`cvz-text-sm ${textClass}`}>{labels.accountPageOpened}</p>
            ) : (
              <>
                <p className={`cvz-text-sm ${textClass}`}>{labels.checkEmail}</p>
                <p className={`cvz-text-xs ${subTextClass}`}>
                  {fillLabel(labels.linkSent, { email: email.trim() })}
                </p>
              </>
            )}
            <button
              onClick={() => setView('email')}
              className={`cvz-text-xs cvz-underline ${subTextClass}`}
            >
              {labels.back}
            </button>
          </div>
        )}

        {view === 'status' && (
          <div className="cvz-flex cvz-flex-col cvz-gap-3">
            <p className={`cvz-text-sm ${textClass}`}>{fillLabel(labels.signedInAs, { email: endUserAuth?.email ?? '' })}</p>
            {status ? (
              <div className={`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${darkMode ? 'cvz-border-gray-600' : 'cvz-border-gray-200'} ${textClass}`}>
                <span>{fillLabel(labels.tokensLeft, { tokens: Math.floor(status.total_vtokens_remaining).toLocaleString(locale) })}</span>
                {status.plan_name && <span className={subTextClass}>{fillLabel(labels.plan, { plan: status.plan_name })}</span>}
                {status.current_period_end && (
                  <span className={subTextClass}>{fillLabel(labels.renews, { date: formatRenewal(status.current_period_end, locale) })}</span>
                )}
                {status.total_vtokens_remaining <= 0 && <span className={subTextClass}>{labels.noBalance}</span>}
              </div>
            ) : (
              !errorMessage && <p className={`cvz-text-sm ${subTextClass}`}>{labels.loadingBalance}</p>
            )}
            {openAccountPage && (
              <button
                onClick={manageAccount}
                className={`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${primaryButtonClass}`}
              >
                {labels.accountPage}
              </button>
            )}
            {plans.length > 0 && (
              <button
                onClick={() => setView('plans')}
                className={`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${primaryButtonClass}`}
              >
                {labels.buyMore}
              </button>
            )}
            <button
              onClick={() => {
                setEmail('');
                setView('email');
                setErrorMessage(null);
              }}
              className={`cvz-text-xs cvz-underline cvz-self-start ${subTextClass}`}
            >
              {labels.differentEmail}
            </button>
            <div className={`cvz-flex cvz-flex-col cvz-gap-1 cvz-border-t cvz-pt-3 ${darkMode ? 'cvz-border-gray-600' : 'cvz-border-gray-200'}`}>
              <button
                onClick={() => {
                  onSignOut();
                  onClose();
                }}
                className={`cvz-rounded-lg cvz-border cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${
                  darkMode
                    ? 'cvz-border-gray-600 cvz-text-gray-100 hover:cvz-bg-gray-700'
                    : 'cvz-border-gray-300 cvz-text-gray-800 hover:cvz-bg-gray-100'
                }`}
              >
                {labels.signOut}
              </button>
              <p className={`cvz-text-xs ${subTextClass}`}>{labels.signOutHint}</p>
            </div>
          </div>
        )}

        {view === 'plans' && (
          <div className="cvz-flex cvz-flex-col cvz-gap-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${darkMode ? 'cvz-border-gray-600' : 'cvz-border-gray-200'}`}
              >
                <div>
                  <p className={`cvz-text-sm cvz-font-medium ${textClass}`}>{plan.name}</p>
                  <p className={`cvz-text-xs ${subTextClass}`}>
                    {plan.kind === 'subscription'
                      ? fillLabel(labels.perPeriod, { price: formatPrice(plan.price_cents, plan.currency, locale) })
                      : formatPrice(plan.price_cents, plan.currency, locale)}
                    {' · '}
                    {fillLabel(labels.planTokens, { tokens: plan.included_vtokens.toLocaleString(locale) })}
                  </p>
                </div>
                <button
                  onClick={() => buyPlan(plan)}
                  disabled={buyingPlanId === plan.id}
                  className={`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${primaryButtonClass}`}
                >
                  {buyingPlanId === plan.id ? labels.redirecting : labels.buy}
                </button>
              </div>
            ))}
            {endUserAuth && (
              <button
                onClick={() => setView('status')}
                className={`cvz-text-xs cvz-underline cvz-self-start ${subTextClass}`}
              >
                {labels.back}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
