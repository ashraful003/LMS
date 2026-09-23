"use client";

import { useState } from "react";
import { MoreHorizontal, ChevronUp, CheckCircle2, Clock, XCircle } from "lucide-react";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import { certificateStatusToneMap, type Certificate, type VerificationStatus } from "@/lib/data/certificates";

const verificationIcon: Record<VerificationStatus, typeof CheckCircle2> = {
  Verified: CheckCircle2,
  Pending: Clock,
  Invalid: XCircle,
};

export function CertificateTable({ rows }: { rows: Certificate[] }) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const allSelected = selected.size > 0 && selected.size === rows.length;

  function toggleAll() {
    setSelected(allSelected ? new Set() : new Set(rows.map((r) => r.id)));
  }

  function toggleOne(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[1080px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="w-10 py-3">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleAll}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
            </th>
            <th className="py-3 pr-3 font-medium">
              <span className="flex items-center gap-1">
                Employee Name <ChevronUp className="h-3.5 w-3.5" />
              </span>
            </th>
            <th className="py-3 pr-3 font-medium">Course / Program</th>
            <th className="py-3 pr-3 font-medium">Certificate ID</th>
            <th className="py-3 pr-3 font-medium">Issue Date</th>
            <th className="py-3 pr-3 font-medium">Expiry Date</th>
            <th className="py-3 pr-3 font-medium">Verification Status</th>
            <th className="py-3 pr-3 font-medium">Certificate Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((cert) => {
            const VerifIcon = verificationIcon[cert.verificationStatus];
            return (
              <tr key={cert.id} className="hover:bg-slate-50/60">
                <td className="py-3">
                  <input
                    type="checkbox"
                    checked={selected.has(cert.id)}
                    onChange={() => toggleOne(cert.id)}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                </td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={cert.employee} size="sm" />
                    <span className="font-medium text-ink-900">{cert.employee}</span>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600">{cert.course}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{cert.certificateId}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-600">{cert.issueDate}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-600">{cert.expiryDate}</td>
                <td className="py-3 pr-3">
                  <span className="inline-flex items-center gap-1.5 text-sm">
                    <VerifIcon
                      className={
                        cert.verificationStatus === "Verified"
                          ? "h-4 w-4 text-emerald-500"
                          : cert.verificationStatus === "Pending"
                            ? "h-4 w-4 text-amber-500"
                            : "h-4 w-4 text-rose-500"
                      }
                    />
                    {cert.verificationStatus}
                  </span>
                </td>
                <td className="py-3 pr-3">
                  <Badge label={cert.certificateStatus} tone={certificateStatusToneMap[cert.certificateStatus]} />
                </td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${cert.employee}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
