// Texts of the end-user login/balance UI (WidgetConfig.endUserLicensing).
// Hosts override any of them with `endUserLabels`; `{name}` placeholders
// are filled in by `fillLabel`.

export interface EndUserLabels {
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

export const DEFAULT_END_USER_LABELS: EndUserLabels = {
  signIn: 'Sign in',
  account: 'Account',
  limitReached: "You've reached the free limit. Sign in to use your own token budget.",
  balanceUsedUp: 'Your token budget is used up.',
  emailIntro: "Enter your email and we'll send you a login link, so you can use your own token budget.",
  emailPlaceholder: 'you@example.com',
  invalidEmail: 'Enter a valid email address.',
  sendLink: 'Send login link',
  resendWait: 'Wait {seconds}s to resend',
  checkEmail: 'Check your email',
  linkSent: 'We sent a login link to {email}. Open it to continue - you can leave this open.',
  linkExpired: 'That link expired before it was opened. You can send a new one below.',
  loginFailed: 'Something went wrong confirming your login. Please try again.',
  signedInAs: 'Signed in as {email}',
  loadingBalance: 'Loading your balance...',
  tokensLeft: '{tokens} tokens left',
  plan: 'Plan: {plan}',
  renews: 'Renews {date}',
  noBalance: 'You have no tokens left. The free limit applies until your budget is topped up.',
  buyMore: 'Buy more',
  buy: 'Buy',
  redirecting: 'Redirecting...',
  perPeriod: '{price} / period',
  planTokens: '{tokens} tokens',
  accountPage: 'Top up or manage',
  accountPageIntro: 'Sign in with your email address on the account page. It opens in a new tab.',
  accountPageOpened: 'Continue in the tab that just opened. Once you have signed in there, you can go on here.',
  differentEmail: 'Use a different email',
  signOut: 'Sign out',
  signOutHint: 'Ends the conversation on this device. Your tokens stay in your account.',
  back: 'Back',
  close: 'Close',
};

export function resolveEndUserLabels(overrides?: Partial<EndUserLabels>): EndUserLabels {
  return { ...DEFAULT_END_USER_LABELS, ...overrides };
}

export function fillLabel(label: string, values: Record<string, string | number>): string {
  return label.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}
