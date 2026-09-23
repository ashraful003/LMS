import { Grid2x2 } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { CompetencyMatrixTable } from "@/components/tables/CompetencyMatrixTable";
import type { CompetencyRow } from "@/lib/data/skills";

export function CompetencyMatrixCard({ rows }: { rows: CompetencyRow[] }) {
  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader
          title="Competency Matrix"
          className="mb-0"
          action={
            <Button size="sm" icon={<Grid2x2 className="h-4 w-4" />}>
              View Full Matrix
            </Button>
          }
        />
        <p className="-mt-2 mb-2 text-sm text-slate-500">Skill proficiency levels across departments and key skill areas.</p>
        <TableToolbar
          searchPlaceholder="Search departments or roles..."
          filters={[
            { options: ["All Departments", "Product & Engineering", "Sales & Business Dev.", "Marketing", "Human Resources"] },
            { options: ["All Roles", "Individual Contributor", "Manager", "Director", "Executive"] },
            { options: ["All Skill Categories", "Leadership", "Technical", "Communication", "Digital"] },
          ]}
        />
      </div>
      <CompetencyMatrixTable rows={rows} />
    </Card>
  );
}
