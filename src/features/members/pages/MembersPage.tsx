import { Filter, MoreHorizontal, Search, UserPlus } from "lucide-react";
import { DataTable, type DataTableColumn } from "../../../components/common/DataTable";
import { StatCard } from "../../../components/common/StatCard";

const members = [
  { name: "Sarah Lopez", email: "sarah.lopez@example.com", plan: "Premium", status: "Active", joined: "Jan 12, 2025", lastVisit: "Today, 10:45 AM" },
  { name: "Alex Rivera", email: "alex.rivera@example.com", plan: "Premium", status: "Active", joined: "Feb 08, 2025", lastVisit: "Today, 10:45 AM" },
  { name: "James Davis", email: "james.davis@example.com", plan: "Standard", status: "Active", joined: "Mar 21, 2025", lastVisit: "Today, 10:45 AM" },
  { name: "Maya Kim", email: "maya.kim@example.com", plan: "Standard", status: "Joined", joined: "Apr 03, 2025", lastVisit: "Today, 10:56 AM" },
  { name: "Ethan Brown", email: "ethan.brown@example.com", plan: "Premium", status: "Joined", joined: "Apr 17, 2025", lastVisit: "Today, 10:56 AM" },
];

const initials = (name: string) => name.split(" ").map((part) => part[0]).join("");

type Member = (typeof members)[number];

const memberColumns: DataTableColumn<Member>[] = [
  {
    key: "member",
    header: "Member",
    render: (member) => (
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">{initials(member.name)}</span>
        <div><p className="font-medium text-heading">{member.name}</p><p className="mt-0.5 text-xs text-muted">{member.email}</p></div>
      </div>
    ),
  },
  { key: "plan", header: "Plan", render: (member) => member.plan, cellClassName: "text-body" },
  {
    key: "status",
    header: "Status",
    render: (member) => <span className="rounded-full bg-secondary-default/15 px-3 py-1 text-xs font-medium text-secondary-default">{member.status}</span>,
  },
  { key: "joined", header: "Joined", render: (member) => member.joined, cellClassName: "text-body" },
  { key: "lastVisit", header: "Last visit", render: (member) => member.lastVisit, cellClassName: "text-body" },
  {
    key: "actions",
    header: "",
    headerClassName: "text-right",
    cellClassName: "text-right",
    render: (member) => <button type="button" aria-label={`Actions for ${member.name}`} className="rounded-md p-1.5 text-body hover:bg-hover hover:text-heading"><MoreHorizontal size={18} aria-hidden="true" /></button>,
  },
];

export const MembersPage = () => {
  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <div className="grid gap-4 sm:grid-cols-[repeat(3,minmax(0,1fr))_auto] sm:items-center">
        <StatCard label="Total members" value="1,482" />
        <StatCard label="Active members" value="1,347" accent="secondary" />
        <StatCard label="New this month" value="42" />
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-card-default">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-semibold text-heading">All members</h3>
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark">
              <UserPlus size={17} aria-hidden="true" />
              Add member
            </button>
            <label className="relative min-w-0 flex-1 sm:w-64">
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input type="search" placeholder="Search members" className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm text-heading outline-none placeholder:text-muted focus:border-primary" />
            </label>
            <button type="button" aria-label="Filter members" className="rounded-lg border border-border p-2 text-body hover:bg-hover hover:text-heading">
              <Filter size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <DataTable rows={members} columns={memberColumns} getRowKey={(member) => member.email} />
      </section>
    </div>
  );
};
