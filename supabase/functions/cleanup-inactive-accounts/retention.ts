export interface AccountActivity {
  created_at: string;
  last_sign_in_at?: string | null;
}

/** Eligible only when the last sign-in (or account creation) is over 12 calendar months ago. */
export function inactiveForTwelveMonths(account: AccountActivity, now = new Date()): boolean {
  const lastActivity = Date.parse(account.last_sign_in_at ?? account.created_at);
  if (!Number.isFinite(lastActivity)) return false;

  const cutoff = new Date(now);
  cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
  return lastActivity < cutoff.getTime();
}
