import { Columns3, List, Plus, SlidersHorizontal } from "lucide-react";

export const LeadFilter = ({ setShowLeadForm }: { setShowLeadForm: (show: boolean) => void; }) => {
    return (
        <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card-default px-3 py-2 text-sm text-heading hover:bg-hover">
                <Plus size={16} aria-hidden="true" />Add Step
            </button>
            <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card-default px-3 py-2 text-sm text-heading hover:bg-hover">
                <SlidersHorizontal size={16} aria-hidden="true" />Filters
            </button>
            <button type="button" aria-label="Kanban view" className="rounded-lg border border-border bg-card-default p-2 text-heading">
                <Columns3 size={17} aria-hidden="true" />
            </button>
            <button type="button" aria-label="List view" className="rounded-lg border border-border bg-card-default p-2 text-body hover:bg-hover">
                <List size={17} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setShowLeadForm(true)} className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-primary-dark">
                <Plus size={16} aria-hidden="true" />Add Lead
            </button>
        </div>
    )
};
