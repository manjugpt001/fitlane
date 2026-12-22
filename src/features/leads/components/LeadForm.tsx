import { X } from "lucide-react";
import type { FormEvent } from "react";

export type LeadFormValues = {
    name: string;
    address: string;
    email: string;
    phone: string;
    source: string;
};

type LeadFormProps = {
    form: LeadFormValues;
    setForm: (form: LeadFormValues) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onClose: () => void;
};

export const LeadForm = ({ form, setForm, onSubmit, onClose }: LeadFormProps) => (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/50 p-4">
        <form onSubmit={onSubmit} className="w-full max-w-lg space-y-5 rounded-2xl border border-border bg-card-default p-6 shadow-xl">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-heading">Add new lead</h2>
                <button type="button" onClick={onClose} aria-label="Close dialog" className="rounded-lg p-1.5 text-body hover:bg-hover"><X size={18} aria-hidden="true" /></button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" value={form.name} required onChange={(value) => setForm({ ...form, name: value })} />
                <Field label="Phone" value={form.phone} required onChange={(value) => setForm({ ...form, phone: value })} />
                <Field label="Email" type="email" value={form.email} required onChange={(value) => setForm({ ...form, email: value })} />
                <Field label="Source" value={form.source} onChange={(value) => setForm({ ...form, source: value })} />
                <div className="sm:col-span-2">
                    <Field label="Address" value={form.address} required onChange={(value) => setForm({ ...form, address: value })} />
                </div>
            </div>
            <div className="flex justify-end gap-2">
                <button type="button" onClick={onClose} className="rounded-lg border border-border px-4 py-2 text-sm text-body">Cancel</button>
                <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark">Save lead</button>
            </div>
        </form>
    </div>
);

const Field = ({ label, value, onChange, type = "text", required = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; required?: boolean }) => (
    <label className="block text-sm font-medium text-heading">
        {label}
        <input required={required} type={type} value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-heading outline-none focus:border-primary" />
    </label>
);
