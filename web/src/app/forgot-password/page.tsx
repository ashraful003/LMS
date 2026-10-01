"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, ArrowLeft, Info, AlertCircle } from "lucide-react";
import { AccentWord, AuthCardIcon, AuthLayout, type AuthFeature } from "@/components/auth/AuthLayout";
import { BoltIcon, EnvelopeIcon, OutlineEnvelopeIcon, ShieldArrowIcon } from "@/components/auth/FilledIcons";
import { IconInput } from "@/components/common/IconInput";
import { findAccount } from "@/lib/accounts";

const features: AuthFeature[] = [
  { icon: ShieldArrowIcon, tone: "bg-[#dfeafc] text-[#1f63e6]", title: "Secure", description: "Your information is always safe with us." },
  { icon: BoltIcon, tone: "bg-[#dcf5e7] text-[#22b566]", title: "Quick", description: "Get the reset link in seconds." },
  { icon: EnvelopeIcon, tone: "bg-[#ece6fb] text-[#7c3aed]", title: "Easy", description: "Simple and hassle-free process." },
];

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const value = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!(await findAccount(value))) {
      setError("We couldn't find an account with that email address.");
      return;
    }
    router.push(`/reset-password?email=${encodeURIComponent(value.toLowerCase())}`);
  }

  return (
    <AuthLayout
      heading={
        <>
          Forgot
          <br />
          Your <AccentWord underline="short">Password?</AccentWord>
        </>
      }
      description="No worries! Enter your registered email address and we'll send you a link to reset your password."
      features={features}
      artwork={{
        src: "/images/forgot-learner.webp",
        alt: "Learner thinking about a locked account",
        width: 1804,
        height: 872,
        handwritingClassName: "bottom-[60%] right-[1%]",
      }}
    >
      <AuthCardIcon icon={OutlineEnvelopeIcon} />
      <div className="mt-6 text-center">
        <h2 className="text-[32px] font-extrabold tracking-tight text-ink-900">Reset Your Password</h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-slate-500">
          Enter your registered email address and we&apos;ll send you a link to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8" noValidate>
        <label htmlFor="email" className="mb-2 block text-[15px] font-semibold text-ink-900">
          Email Address
        </label>
        <IconInput
          id="email"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          value={email}
          invalid={!!error}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
        />
        {error && (
          <p role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-rose-600">
            <AlertCircle className="h-4 w-4 flex-none" />
            {error}
          </p>
        )}
        <button
          type="submit"
          className="mt-8 h-12 w-full rounded-lg bg-[#0d63f3] text-base font-semibold text-white shadow-sm hover:bg-brand-700"
        >
          Send Reset Link
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs font-medium text-slate-500">
        <span className="h-px flex-1 bg-slate-200" />
        OR
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <Link
        href="/login"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#9bbcf5] text-base font-medium text-[#0d63f3] hover:bg-brand-50"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Login
      </Link>

      <div className="mt-7 flex items-center gap-3 rounded-lg bg-[#eef4fd] px-5 py-5 text-sm leading-relaxed text-[#1f3a8a]">
        <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#0d63f3] text-white">
          <Info className="h-4 w-4" />
        </span>
        <p>
          Check your inbox (and spam folder) for the reset link.
          <br />
          The link will expire in <strong className="font-bold text-ink-900">30 minutes.</strong>
        </p>
      </div>
    </AuthLayout>
  );
}
