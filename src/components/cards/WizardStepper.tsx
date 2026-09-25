import { Check } from "lucide-react";
import { Card } from "@/components/common/Card";
import { cn } from "@/lib/utils";

interface WizardStepperProps {
  steps: string[];
  activeIndex: number;
}

export function WizardStepper({ steps, activeIndex }: WizardStepperProps) {
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-4 overflow-x-auto">
        {steps.map((step, idx) => {
          const isDone = idx < activeIndex;
          const isActive = idx === activeIndex;
          return (
            <div key={step} className="flex flex-none items-center gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex h-7 w-7 flex-none items-center justify-center rounded-full text-sm font-semibold",
                    isDone ? "bg-emerald-500 text-white" : isActive ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-400",
                  )}
                >
                  {isDone ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </span>
                <span className={cn("whitespace-nowrap text-sm font-medium", isActive ? "text-ink-900" : "text-slate-500")}>
                  {step}
                </span>
              </div>
              {idx < steps.length - 1 && <span className="h-px w-8 flex-none bg-slate-200 sm:w-12" />}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
