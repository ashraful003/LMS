import { cn } from "@/lib/utils";

export type UserRole = "Org Admin" | "Learner" | "Instructor" | "Manager";

const roleStyles: Record<UserRole, string> = {
  "Org Admin": "bg-violet-50 text-violet-600",
  Learner: "bg-blue-50 text-blue-600",
  Instructor: "bg-amber-50 text-amber-600",
  Manager: "bg-emerald-50 text-emerald-600",
};

export function RoleBadge({ role, className }: { role: UserRole; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap", roleStyles[role], className)}>
      {role}
    </span>
  );
}
