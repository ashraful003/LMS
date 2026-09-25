import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const gradients: Record<string, string> = {
  Leadership: "from-blue-400 to-blue-600",
  "Soft Skills": "from-violet-400 to-violet-600",
  Productivity: "from-amber-400 to-amber-600",
  Compliance: "from-rose-400 to-rose-600",
  Culture: "from-pink-400 to-pink-600",
  Technical: "from-emerald-400 to-emerald-600",
};

export function ProgramThumbnail({ category, className }: { category: string; className?: string }) {
  const gradient = gradients[category] ?? "from-slate-400 to-slate-600";
  return (
    <span
      className={cn(
        "flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-gradient-to-br text-white",
        gradient,
        className,
      )}
    >
      <BookOpen className="h-5 w-5" />
    </span>
  );
}
