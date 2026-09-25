import { Download, Video } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { SupportSessionsTable } from "@/components/tables/SupportSessionsTable";
import type { SupportSession } from "@/lib/data/supportSessions";

export function SupportSessionsDirectoryCard({ sessions }: { sessions: SupportSession[] }) {
  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Support Sessions"
          className="mb-0"
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
                Export
              </Button>
              <Button size="sm" icon={<Video className="h-4 w-4" />}>
                Start Support Session
              </Button>
            </div>
          }
        />
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search sessions, requestors, or issues..." containerClassName="min-w-[220px] flex-1" />
          <Select options={["All Organizations", "Acme Corp", "GlobalTech", "InnovateSoft", "BrightLearn", "NextStep Ltd.", "CareWell Health", "Apex Manufacturing"]} className="w-40" />
          <Select options={["All Types", "Login Issue", "Video Playback", "Course Upload", "Certificate Issue", "SSO Integration", "Seat Mismatch", "Platform Error", "Reporting Issue"]} className="w-36" />
          <Select options={["All Status", "Open", "In Progress", "Escalated", "Waiting", "Resolved"]} className="w-36" />
          <Select options={["All Priority", "Critical", "High", "Medium", "Low"]} className="w-36" />
        </div>
      </div>
      <SupportSessionsTable rows={sessions} />
    </Card>
  );
}
