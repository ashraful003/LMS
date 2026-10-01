"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { X, UserPlus, Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import { Avatar } from "@/components/common/Avatar";
import { findAccount, listAccounts } from "@/lib/accounts";
import { roleLabels, type SessionUser } from "@/lib/session";
import { cn } from "@/lib/utils";

export type SsoProvider = "google" | "microsoft";

const providerCopy: Record<SsoProvider, { name: string; title: string; subtitle: string; accent: string }> = {
  google: { name: "Google", title: "Choose an account", subtitle: "to continue to Proshikhon", accent: "bg-[#1a73e8] hover:bg-[#1765cc]" },
  microsoft: { name: "Microsoft", title: "Pick an account", subtitle: "to sign in to Proshikhon", accent: "bg-[#0067b8] hover:bg-[#005da6]" },
};

interface SsoAccountPickerProps {
  provider: SsoProvider;
  onClose: () => void;
  onSignedIn: (user: SessionUser) => void;
}

export function SsoAccountPicker({ provider, onClose, onSignedIn }: SsoAccountPickerProps) {
  const copy = providerCopy[provider];
  const [accounts] = useState(listAccounts);
  const [mode, setMode] = useState<"pick" | "email">("pick");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<SessionUser | null>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && !pending && onClose();
    window.addEventListener("keydown", onKey);
    dialog.current?.querySelector<HTMLElement>("button, input")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, pending, mode]);

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => onSignedIn(pending), 900);
    return () => clearTimeout(timer);
  }, [pending, onSignedIn]);

  async function submitEmail(event: FormEvent) {
    event.preventDefault();
    const account = await findAccount(email);
    if (!account) {
      setError(`No Proshikhon account is linked to this ${copy.name} account. Ask your organization admin for an invite, or sign up with an organization code.`);
      return;
    }
    setError(null);
    setPending(account);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4" onClick={() => !pending && onClose()}>
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label={`Sign in with ${copy.name}`}
        onClick={(e) => e.stopPropagation()}
        className={cn("relative w-full max-w-[440px] bg-white shadow-popover", provider === "google" ? "rounded-2xl" : "rounded-none")}
      >
        {!pending && (
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <div className="px-6 pb-6 pt-7 sm:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            {provider === "google" ? <GoogleIcon className="h-5 w-5" /> : <MicrosoftIcon className="h-5 w-5" />}
            <span className="font-medium">Sign in with {copy.name}</span>
          </div>

          {pending ? (
            <div className="flex flex-col items-center py-10 text-center" role="status">
              <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
              <p className="mt-4 font-medium text-ink-900">Signing you in as {pending.name}</p>
              <p className="mt-1 text-sm text-slate-500">{pending.email}</p>
            </div>
          ) : mode === "pick" ? (
            <>
              <h2 className="mt-5 text-2xl font-normal text-ink-900">{copy.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{copy.subtitle}</p>
              <ul className="mt-5 max-h-[340px] divide-y divide-slate-100 overflow-y-auto border-y border-slate-100">
                {accounts.map((account) => (
                  <li key={account.email}>
                    <button
                      type="button"
                      onClick={() => setPending(account)}
                      className="flex w-full items-center gap-3 px-1 py-3 text-left hover:bg-slate-50"
                    >
                      <Avatar name={account.name} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-ink-900">{account.name}</span>
                        <span className="block truncate text-xs text-slate-500">{account.email}</span>
                      </span>
                      <span className="flex-none rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {roleLabels[account.role]}
                      </span>
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setMode("email")}
                    className="flex w-full items-center gap-3 px-1 py-3 text-left text-sm font-medium text-ink-900 hover:bg-slate-50"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                      <UserPlus className="h-4 w-4" />
                    </span>
                    Use another account
                  </button>
                </li>
              </ul>
            </>
          ) : (
            <form onSubmit={submitEmail} noValidate>
              <h2 className="mt-5 text-2xl font-normal text-ink-900">Sign in</h2>
              <p className="mt-1 text-sm text-slate-600">Use your {copy.name} account</p>
              <label htmlFor="sso-email" className="sr-only">
                Email
              </label>
              <input
                id="sso-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="mt-5 h-12 w-full rounded-md border border-slate-300 px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
              {error && (
                <p role="alert" className="mt-3 flex gap-2 text-sm text-rose-600">
                  <AlertCircle className="mt-0.5 h-4 w-4 flex-none" />
                  {error}
                </p>
              )}
              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setMode("pick");
                    setError(null);
                  }}
                  className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button type="submit" className={cn("h-10 rounded-md px-6 text-sm font-semibold text-white", copy.accent)}>
                  Next
                </button>
              </div>
            </form>
          )}
        </div>
        <p className="border-t border-slate-100 px-6 py-3 text-center text-[11px] text-slate-400 sm:px-8">
          Demo sign-in — simulates the {copy.name} consent screen.
        </p>
      </div>
    </div>
  );
}

export function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z" />
      <path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-2.9-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.2-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}

export function MicrosoftIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1" y="1" width="10.5" height="10.5" fill="#F25022" />
      <rect x="12.5" y="1" width="10.5" height="10.5" fill="#7FBA00" />
      <rect x="1" y="12.5" width="10.5" height="10.5" fill="#00A4EF" />
      <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900" />
    </svg>
  );
}
