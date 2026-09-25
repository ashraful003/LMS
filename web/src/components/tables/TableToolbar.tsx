import type { ReactNode } from "react";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";

interface TableToolbarProps {
  searchPlaceholder: string;
  filters: { options: string[] }[];
  actions?: ReactNode;
}

export function TableToolbar({ searchPlaceholder, filters, actions }: TableToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* min-w keeps the search field from being crushed when many filters wrap
          onto the same flex row; it drops to its own full-width line instead. */}
      <SearchInput placeholder={searchPlaceholder} containerClassName="min-w-[220px] flex-1" />
      {filters.map((filter, idx) => (
        <Select key={idx} options={filter.options} className="w-full sm:w-40" />
      ))}
      {actions && <div className="flex flex-none flex-wrap gap-3">{actions}</div>}
    </div>
  );
}
