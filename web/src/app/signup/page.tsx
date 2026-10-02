"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, GraduationCap, Award, User, Mail, Phone, KeyRound, Lock, AlertCircle, Loader2 } from "lucide-react";
import { AccentWord, AuthLayout, type AuthFeature } from "@/components/auth/AuthLayout";
import { IconInput } from "@/components/common/IconInput";
import { PasswordRulesList } from "@/components/shared/PasswordRulesList";
import { organizationCodes, registerAccount, type RegistrationInput } from "@/lib/accounts";
import { isStrongPassword } from "@/lib/password";
import { roleHome } from "@/lib/session";
import { useSession } from "@/components/providers/SessionProvider";

const features: AuthFeature[] = [
  { icon: Building2, tone: "bg-blue-100 text-brand-600", title: "Join Your Organization", description: "Use the code your admin shared with you" },
  { icon: GraduationCap, tone: "bg-emerald-100 text-emerald-600", title: "Learn Anywhere", description: "On the web and the mobile app" },
  { icon: Award, tone: "bg-violet-100 text-violet-600", title: "Earn Certificates", description: "Get recognized for what you learn" },
];

type Errors = Partial<Record<keyof RegistrationInput | "confirm" | "terms", string>>;

export default function SignUpPage() {
  const router = useRouter();
  const { signIn } = useSession();
  const [form, setForm] = useState<RegistrationInput>({ fullName: "", email: "", phone: "", orgCode: "", password: "" });
  const [confirm, setConfirm] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  function update(field: keyof RegistrationInput, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (form.fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (!form.orgCode.trim()) next.orgCode = "Enter the organization code from your admin.";
    if (!isStrongPassword(form.password)) next.password = "Your password doesn't meet all the requirements.";
    if (confirm !== form.password) next.confirm = "Passwords don't match.";
    if (!terms) next.terms = "Please accept the Terms of Service and Privacy Policy.";
    return next;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    const result = await registerAccount(form);
    if (!result.ok) {
      setSubmitting(false);
      setErrors({ [result.field]: result.message });
      return;
    }
    // the server has already signed the new account in
    signIn(result.user.role, result.user);
    router.push(roleHome[result.user.role]);
  }

  return (
    <AuthLayout
      heading={
        <>
          Start Your
          <br />
          <AccentWord underline>Learning</AccentWord> Journey
        </>
      }
      description="Create your Proshikhon account to access your organization's courses, track progress and earn certificates."
      features={features}
    >
      <div className="text-center">
        <h2 className="text-[32px] font-extrabold tracking-tight text-ink-900">Create Account</h2>
        <p className="mt-2 text-base text-slate-500">Join your organization on Proshikhon</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
        <Field id="fullName" label="Full Name" error={errors.fullName}>
          <IconInput id="fullName" icon={User} autoComplete="name" placeholder="Enter your full name" value={form.fullName} invalid={!!errors.fullName} onChange={(e) => update("fullName", e.target.value)} />
        </Field>
        <Field id="email" label="Email Address" error={errors.email}>
          <IconInput id="email" icon={Mail} type="email" autoComplete="email" placeholder="Enter your email address" value={form.email} invalid={!!errors.email} onChange={(e) => update("email", e.target.value)} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="phone" label="Phone (optional)">
            <IconInput id="phone" icon={Phone} type="tel" autoComplete="tel" placeholder="+880 1XXX XXXXXX" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
          </Field>
          <Field
            id="orgCode"
            label="Organization Code"
            error={errors.orgCode}
            hint={`Demo codes: ${Object.keys(organizationCodes).join(", ")}`}
          >
            <IconInput id="orgCode" icon={KeyRound} placeholder="e.g. ACME-2024" value={form.orgCode} invalid={!!errors.orgCode} onChange={(e) => update("orgCode", e.target.value)} />
          </Field>
        </div>
        <Field id="password" label="New Password" error={errors.password}>
          <IconInput id="password" icon={Lock} revealable autoComplete="new-password" placeholder="Enter your new password" value={form.password} invalid={!!errors.password} onChange={(e) => update("password", e.target.value)} />
        </Field>
        <Field id="confirm" label="Confirm New Password" error={errors.confirm}>
          <IconInput
            id="confirm"
            icon={Lock}
            revealable
            autoComplete="new-password"
            placeholder="Confirm your new password"
            value={confirm}
            invalid={!!errors.confirm}
            onChange={(e) => {
              setConfirm(e.target.value);
              setErrors((x) => ({ ...x, confirm: undefined }));
            }}
          />
        </Field>

        <PasswordRulesList value={form.password} />

        <div>
          <label className="flex items-start gap-2.5 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => {
                setTerms(e.target.checked);
                setErrors((x) => ({ ...x, terms: undefined }));
              }}
              className="mt-0.5 h-4 w-4 flex-none rounded border-slate-300 accent-brand-600"
            />
            <span>
              I agree to the{" "}
              <Link href="/help" className="font-medium text-brand-600 hover:text-brand-700">Terms of Service</Link> and{" "}
              <Link href="/help" className="font-medium text-brand-600 hover:text-brand-700">Privacy Policy</Link>.
            </span>
          </label>
          {errors.terms && <ErrorText>{errors.terms}</ErrorText>}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0d63f3] text-base font-semibold text-white shadow-sm hover:bg-brand-700 disabled:opacity-70"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Create Account
        </button>
      </form>

      <p className="mt-6 text-center text-[15px] text-slate-600">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand-600 hover:text-brand-700">
          Log In
        </Link>
      </p>
    </AuthLayout>
  );
}

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[15px] font-semibold text-ink-900">
        {label}
      </label>
      {children}
      {error ? <ErrorText>{error}</ErrorText> : hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm text-rose-600">
      <AlertCircle className="mt-0.5 h-4 w-4 flex-none" />
      {children}
    </p>
  );
}
