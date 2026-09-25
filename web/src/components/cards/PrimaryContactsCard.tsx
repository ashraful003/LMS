import { Users2, Pencil, Mail, Phone } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Avatar } from "@/components/common/Avatar";
import type { PrimaryContact } from "@/lib/data/organization";

export function PrimaryContactsCard({ contacts }: { contacts: PrimaryContact[] }) {
  return (
    <Card>
      <CardHeader
        title="Primary Contacts"
        action={
          <Button variant="secondary" size="sm" icon={<Pencil className="h-3.5 w-3.5" />}>
            Edit
          </Button>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {contacts.map((contact) => (
          <div key={contact.id} className="flex items-start gap-3 rounded-lg border border-slate-100 p-3.5">
            <Avatar name={contact.name} size="lg" />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-xs font-medium text-brand-600">
                <Users2 className="h-3 w-3" />
                {contact.role}
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold text-ink-900">{contact.name}</p>
              <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
                <Mail className="h-3 w-3 flex-none" />
                <span className="truncate">{contact.email}</span>
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                <Phone className="h-3 w-3 flex-none" />
                {contact.phone}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
