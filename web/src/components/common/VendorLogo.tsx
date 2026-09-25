import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";
import { vendorIcon, vendorIconTone } from "@/lib/data/vendors";

const toneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-slate-100 text-slate-500",
};

interface VendorLogoProps {
  name: string;
  size?: "sm" | "md";
  className?: string;
}

const sizeStyles = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
};

const iconSizeStyles = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
};

export function VendorLogo({ name, size = "md", className }: VendorLogoProps) {
  const Icon = vendorIcon[name];
  const tone = vendorIconTone[name] ?? "neutral";
  return (
    <span className={cn("flex flex-none items-center justify-center rounded-lg", sizeStyles[size], toneStyles[tone], className)}>
      <Icon className={iconSizeStyles[size]} />
    </span>
  );
}
