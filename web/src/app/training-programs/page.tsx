import { Plus } from "lucide-react";
import { TrainingProgramsShell } from "@/components/layout/TrainingProgramsShell";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Button } from "@/components/common/Button";
import { CompactStatCard } from "@/components/cards/CompactStatCard";
import { ProgramsDirectoryCard } from "@/components/tables/ProgramsDirectoryCard";
import { programStats, trainingPrograms } from "@/lib/data/programs";

export default function TrainingProgramsPage() {
  return (
    <TrainingProgramsShell>
      <Breadcrumb items={["Training Programs", "Manage Programs"]} activeLabel="Organization Admin / HR-L&D — Screen 3" />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-ink-900 sm:text-[28px]">Manage Training Programs</h2>
          <p className="mt-1 text-sm text-slate-500">
            Create, manage and track training programs for your organization.
          </p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} className="flex-none">
          Create New Program
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {programStats.map((stat) => (
          <CompactStatCard key={stat.id} data={stat} />
        ))}
      </div>

      <ProgramsDirectoryCard programs={trainingPrograms} />
    </TrainingProgramsShell>
  );
}
