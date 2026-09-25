import { cn } from "@/lib/utils";

const palette = [
  "bg-blue-100 text-blue-700",
  "bg-amber-100 text-amber-700",
  "bg-violet-100 text-violet-700",
  "bg-emerald-100 text-emerald-700",
  "bg-rose-100 text-rose-700",
  "bg-cyan-100 text-cyan-700",
];

function hashToIndex(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i++) hash = (hash + input.charCodeAt(i)) % palette.length;
  return hash;
}

interface OrgLogoProps {
  code: string;
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: "h-8 w-8 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-14 w-14 text-lg",
};

/** Square, colored initials badge for an organization, e.g. "AC" for Acme Corp. */
export function OrgLogo({ code, name, size = "md", className }: OrgLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex flex-none items-center justify-center rounded-lg font-semibold uppercase",
        sizeStyles[size],
        palette[hashToIndex(name)],
        className,
      )}
    >
      {code}
    </span>
  );
}
