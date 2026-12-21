import { Dumbbell, Filter, MoreHorizontal, Plus, Search } from "lucide-react";
import { DataTable, type DataTableColumn } from "../../../components/common/DataTable";
import { StatCard } from "../../../components/common/StatCard";

const classes = [
  { name: "Morning Yoga", trainer: "Olivia Carter", date: "Today", time: "07:00 AM", duration: "60 min", capacity: "18 / 20", status: "Scheduled" },
  { name: "HIIT Training", trainer: "Marcus Johnson", date: "Today", time: "09:30 AM", duration: "45 min", capacity: "24 / 25", status: "Almost full" },
  { name: "Strength & Conditioning", trainer: "Daniel Lee", date: "Today", time: "05:00 PM", duration: "60 min", capacity: "16 / 20", status: "Scheduled" },
  { name: "Pilates Basics", trainer: "Sophia Miller", date: "Tomorrow", time: "08:00 AM", duration: "50 min", capacity: "12 / 18", status: "Scheduled" },
  { name: "Boxing Fundamentals", trainer: "James Wilson", date: "Tomorrow", time: "06:30 PM", duration: "60 min", capacity: "20 / 20", status: "Full" },
];

type GymClass = (typeof classes)[number];

const statusClasses: Record<GymClass["status"], string> = {
  Scheduled: "bg-secondary-default/15 text-secondary-default",
  "Almost full": "bg-warning/15 text-warning",
  Full: "bg-danger/15 text-danger",
};

const classColumns: DataTableColumn<GymClass>[] = [
  {
    key: "class",
    header: "Class",
    render: (gymClass) => (
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Dumbbell size={17} aria-hidden="true" />
        </span>
        <div>
          <p className="font-medium text-heading">{gymClass.name}</p>
          <p className="mt-0.5 text-xs text-muted">{gymClass.trainer}</p>
        </div>
      </div>
    ),
  },
  {
    key: "schedule",
    header: "Schedule",
    render: (gymClass) => (
      <div>
        <p className="text-body">{gymClass.date}, {gymClass.time}</p>
        <p className="mt-0.5 text-xs text-muted">{gymClass.duration}</p>
      </div>
    ),
  },
  {
    key: "capacity",
    header: "Capacity",
    render: (gymClass) => <span className="text-body">{gymClass.capacity}</span>,
  },
  {
    key: "status",
    header: "Status",
    render: (gymClass) => <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses[gymClass.status]}`}>{gymClass.status}</span>,
  },
  {
    key: "actions",
    header: "",
    headerClassName: "text-right",
    cellClassName: "text-right",
    render: (gymClass) => (
      <button type="button" aria-label={`Actions for ${gymClass.name}`} className="rounded-md p-1.5 text-body hover:bg-hover hover:text-heading">
        <MoreHorizontal size={18} aria-hidden="true" />
      </button>
    ),
  },
];

export const ClassesPage = () => {
  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total classes" value="48" />
        <StatCard label="Classes today" value="12" accent="secondary" />
        <StatCard label="Average attendance" value="89%" />
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-card-default">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-heading">Upcoming classes</h3>
            <p className="mt-1 text-sm text-body">Manage schedules, trainers, and class capacity.</p>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark">
              <Plus size={17} aria-hidden="true" />
              Add class
            </button>
            <label className="relative min-w-0 flex-1 sm:w-56">
              <span className="sr-only">Search classes</span>
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input type="search" placeholder="Search classes" className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm text-heading outline-none placeholder:text-muted focus:border-primary" />
            </label>
            <button type="button" aria-label="Filter classes" className="rounded-lg border border-border p-2 text-body hover:bg-hover hover:text-heading">
              <Filter size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <DataTable rows={classes} columns={classColumns} getRowKey={(gymClass) => `${gymClass.name}-${gymClass.date}-${gymClass.time}`} />
      </section>
    </div>
  );
};
