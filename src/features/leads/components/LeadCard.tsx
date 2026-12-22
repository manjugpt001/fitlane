import { GripVertical, MapPin, MessageSquare, MoreVertical, Phone, StickyNote, UserRoundCheck } from "lucide-react";

import type { Lead } from "../../gym/types";

export const LeadCard = ({ lead, onConvert }: { lead: Lead; onConvert: () => void }) => {
    return (
        <article className="rounded-xl border border-border p-3 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-heading">{lead.name}</p>
                    <p className="mt-1 truncate text-xs text-muted">{lead.email}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1 py-2">
                    <button type="button" onClick={onConvert} aria-label={`Convert ${lead.name} to member`} className="rounded-md border border-border p-1.5 text-body hover:bg-secondary-default/10 hover:text-secondary-default">
                        <UserRoundCheck size={16} aria-hidden="true" />
                    </button>
                    <button type="button" aria-label={`Options for ${lead.name}`} className="rounded-md border border-border p-1.5 text-body hover:bg-hover">
                        <MoreVertical size={16} aria-hidden="true" />
                    </button>
                    <GripVertical size={15} className="text-muted" aria-hidden="true" /></div>
            </div>
            <div className="space-y-1.5 border-t border-border pt-3 text-xs text-body flex gap-1 flex-col">
                <p className="flex items-center gap-3">
                    <Phone size={14} className="shrink-0 text-muted" aria-hidden="true" />{lead.phone}</p>
                <p className="flex items-start gap-2">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                    <span className="line-clamp-2">{lead.address}</span></p>
            </div>
            <div className="my-3 border-t border-border" />
            <div className="space-y-2 text-xs text-body flex gap-1 flex-col">
                <button type="button" className="flex items-center gap-2 hover:text-heading">
                    <MessageSquare size={15} aria-hidden="true" />Add Task...
                </button>
                <button type="button" className="flex items-center gap-2 hover:text-heading">
                    <StickyNote size={15} aria-hidden="true" />Add Note...
                </button>
            </div>
        </article>
    )
};
