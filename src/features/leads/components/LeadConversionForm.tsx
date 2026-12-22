import { Check, X } from "lucide-react";
import type { FormEvent } from "react";
import type { Lead, PlanDuration } from "../../gym/types";

const plans: PlanDuration[] = ["Monthly", "Quarterly", "Half-yearly", "Yearly"];

export type LeadConversionValues = {
    plan: PlanDuration;
    photoName: string;
    idProofName: string;
    paid: boolean;
};

type LeadConversionFormProps = {
    lead: Lead;
    conversion: LeadConversionValues;
    setConversion: (conversion: LeadConversionValues) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onClose: () => void;
};

export const LeadConversionForm = ({ lead, conversion, setConversion, onSubmit, onClose }: LeadConversionFormProps) => (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/50 p-4">
        <form onSubmit={onSubmit} className="w-full max-w-lg space-y-5 rounded-2xl border border-border bg-card-default p-6 shadow-xl">
            <ModalHeader title={`Convert ${lead.name}`} onClose={onClose} />
            <p className="text-sm text-body">After payment is confirmed, this lead moves to Members.</p>
            <label className="block text-sm font-medium text-heading">
                Membership plan
                <select value={conversion.plan} onChange={(event) => setConversion({ ...conversion, plan: event.target.value as PlanDuration })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-heading">
                    {plans.map((plan) => <option key={plan}>{plan}</option>)}
                </select>
            </label>
            <FileField label="Member photo" value={conversion.photoName} onChange={(value) => setConversion({ ...conversion, photoName: value })} />
            <FileField label="ID proof" value={conversion.idProofName} onChange={(value) => setConversion({ ...conversion, idProofName: value })} />
            <label className="flex items-center gap-2 text-sm text-heading">
                <input type="checkbox" checked={conversion.paid} onChange={(event) => setConversion({ ...conversion, paid: event.target.checked })} className="size-4 accent-primary" />Payment received
            </label>
            <div className="flex justify-end gap-2">
                <button type="button" onClick={onClose} className="rounded-lg border border-border px-4 py-2 text-sm text-body">Cancel</button>
                <button type="submit" disabled={!conversion.paid} className="inline-flex items-center gap-2 rounded-lg bg-secondary-default px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50">
                    <Check size={16} aria-hidden="true" />Create member
                </button>
            </div>
        </form>
    </div>
);

const ModalHeader = ({ title, onClose }: { title: string; onClose: () => void }) => (
    <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-heading">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close dialog" className="rounded-lg p-1.5 text-body hover:bg-hover"><X size={18} aria-hidden="true" /></button>
    </div>
);

const FileField = ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => (
    <label className="block text-sm font-medium text-heading">
        {label}
        <input type="file" onChange={(event) => onChange(event.target.files?.[0]?.name ?? "")} className="mt-1 block w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-body file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1 file:text-primary" />
        {value && <span className="mt-1 block text-xs text-muted">Selected: {value}</span>}
    </label>
);
