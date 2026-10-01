import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ShieldX } from "lucide-react";
import { SystemStatusPage } from "@/components/shared/SystemStatusPage";
import { ROLE_COOKIE, isRole, roleHome, roleLabels } from "@/lib/session";

export const metadata: Metadata = { title: "Proshikhon | Access Denied" };

export default function AccessDeniedPage() {
  const role = cookies().get(ROLE_COOKIE)?.value;
  const signedIn = isRole(role);

  return (
    <SystemStatusPage
      code="403"
      icon={ShieldX}
      tone="rose"
      title="Access Denied"
      message={
        <>
          You don&apos;t have permission to access this resource.
          {signedIn && (
            <span className="mt-2 block text-sm">
              You&apos;re signed in as <strong className="text-ink-900">{roleLabels[role]}</strong>. If you think you should have access, contact
              your organization admin.
            </span>
          )}
        </>
      }
      actions={[
        { label: "Go to Dashboard", href: signedIn ? roleHome[role] : "/login", primary: true },
        { label: "Sign in as someone else", href: "/login" },
      ]}
    />
  );
}
