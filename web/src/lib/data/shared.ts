import { Building2, Users, Grid3x3, Globe } from "lucide-react";
import type { BannerStat } from "@/components/layout/PageBanner";

export const orgBannerStats: BannerStat[] = [
  { icon: Building2, label: "Acme Corp" },
  { icon: Users, label: "860 employees" },
  { icon: Grid3x3, label: "12 departments" },
  { icon: Globe, label: "Growing skills together" },
];

/** Same org stats with a screen-specific closing tagline in place of the default one. */
export function orgBannerStatsWithTagline(tagline: string): BannerStat[] {
  return [orgBannerStats[0], orgBannerStats[1], orgBannerStats[2], { icon: Globe, label: tagline }];
}
