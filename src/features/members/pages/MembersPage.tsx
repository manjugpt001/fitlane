import { useMemo, useState } from "react";
import { FileText, Filter, MoreHorizontal, Search, UserPlus } from "lucide-react";
import { DataTable, type DataTableColumn } from "../../../components/common/DataTable";
import { StatCard } from "../../../components/common/StatCard";
import { getMembers } from "../../gym/data/gymStore";
import type { Member as StoredMember } from "../../gym/types";

type MemberRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  plan: string;
  status: string;
  joined: string;
  photoName?: string;
  idProofName?: string;
};

const demoMembers: MemberRow[] = [
  { id: "demo-sarah", name: "Sarah Lopez", email: "sarah.lopez@example.com", phone: "—", plan: "Premium", status: "Active", joined: "Jan 12, 2025" },
  { id: "demo-alex", name: "Alex Rivera", email: "alex.rivera@example.com", phone: "—", plan: "Premium", status: "Active", joined: "Feb 08, 2025" },
  { id: "demo-james", name: "James Davis", email: "james.davis@example.com", phone: "—", plan: "Standard", status: "Active", joined: "Mar 21, 2025" },
];

const initials = (name: string) => name.split(" ").map((part) => part[0]).join("");

const toMemberRow = (member: StoredMember): MemberRow => ({
  id: member.id,
  name: member.name,
  email: member.email,
  phone: member.phone,
  plan: member.plan,
  status: member.status,
  joined: new Date(member.joinedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
  photoName: member.photoName,
  idProofName: member.idProofName,
});

export const MembersPage = () => {
  const [search, setSearch] = useState("");
  const members = useMemo(() => [...getMembers().map(toMemberRow), ...demoMembers], []);
  const visibleMembers = members.filter((member) => `${member.name} ${member.email} ${member.phone}`.toLowerCase().includes(search.toLowerCase()));
  const memberColumns: DataTableColumn<MemberRow>[] = [
    { key: "member", header: "Member", render: (member) => <div className="flex items-center gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">{initials(member.name)}</span><div><p className="font-medium text-heading">{member.name}</p><p className="mt-0.5 text-xs text-muted">{member.email}</p></div></div> },
    { key: "phone", header: "Phone", render: (member) => member.phone, cellClassName: "text-body" },
    { key: "plan", header: "Plan", render: (member) => <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{member.plan}</span> },
    { key: "documents", header: "Documents", render: (member) => member.photoName || member.idProofName ? <span className="inline-flex items-center gap-1.5 text-xs text-secondary-default"><FileText size={14} aria-hidden="true" />Photo + ID saved</span> : <span className="text-xs text-muted">Not uploaded</span> },
    { key: "status", header: "Status", render: (member) => <span className="rounded-full bg-secondary-default/15 px-3 py-1 text-xs font-medium text-secondary-default">{member.status}</span> },
    { key: "joined", header: "Joined", render: (member) => member.joined, cellClassName: "text-body" },
    { key: "actions", header: "", headerClassName: "text-right", cellClassName: "text-right", render: (member) => <button type="button" aria-label={`Actions for ${member.name}`} className="rounded-md p-1.5 text-body hover:bg-hover hover:text-heading"><MoreHorizontal size={18} aria-hidden="true" /></button> },
  ];

  return <div className="mx-auto max-w-[1200px] space-y-6">
    <div className="grid gap-4 md:grid-cols-3"><StatCard label="Total members" value={String(members.length)} /><StatCard label="Active members" value={String(members.filter((member) => member.status === "Active").length)} accent="secondary" /><StatCard label="New this month" value={String(getMembers().length)} /></div>
    <section className="overflow-hidden rounded-xl border border-border bg-card-default">
      <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="font-semibold text-heading">All members</h3><p className="mt-1 text-sm text-body">Paid leads appear here with their plan and documents.</p></div><div className="flex flex-wrap justify-end gap-2"><button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark"><UserPlus size={17} aria-hidden="true" />Add member</button><label className="relative min-w-0 flex-1 sm:w-64"><span className="sr-only">Search members</span><Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search members" className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm text-heading outline-none placeholder:text-muted focus:border-primary" /></label><button type="button" aria-label="Filter members" className="rounded-lg border border-border p-2 text-body hover:bg-hover hover:text-heading"><Filter size={18} aria-hidden="true" /></button></div></div>
      <DataTable rows={visibleMembers} columns={memberColumns} getRowKey={(member) => member.id} />
    </section>
  </div>;
};
