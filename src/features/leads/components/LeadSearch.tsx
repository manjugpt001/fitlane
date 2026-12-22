import { Filter, Search } from "lucide-react";

export const LeadSearch = ({ search, setSearch }: { search: string; setSearch: (value: string) => void }) => {
    return (<div className="flex items-center gap-3">
        <label className="relative max-w-sm flex-1">
            <span className="sr-only">Search leads</span>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Search leads..." className="w-full rounded-lg border border-border bg-card-default py-2 pl-9 pr-3 text-sm text-heading outline-none placeholder:text-muted focus:border-primary" />
        </label>
        <button type="button" aria-label="Filter leads" className="rounded-lg border border-border p-2 text-body hover:bg-hover">
            <Filter size={17} aria-hidden="true" />
        </button>
    </div>
    )
};
