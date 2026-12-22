import { useMemo, useState, type FormEvent } from "react";
import { MoreVertical } from "lucide-react";
import { getLeads, getMembers, saveLeads, saveMembers } from "../../gym/data/gymStore";
import type { Lead, LeadStatus } from "../../gym/types";
import { LeadCard } from "../components/LeadCard";
import { LeadFilter } from "../components/LeadFilter";
import { LeadSearch } from "../components/LeadSearch";
import { LeadForm, type LeadFormValues } from "../components/LeadForm";
import { LeadConversionForm, type LeadConversionValues } from "../components/LeadConversionForm";

const statuses: { label: LeadStatus; countClass: string; columnClass: string; dotClass: string }[] = [
  { label: "New", countClass: "text-body", columnClass: "border-border bg-card-default", dotClass: "bg-slate-400" },
  { label: "Contacted", countClass: "text-sky-600", columnClass: "border-sky-200 bg-sky-50/30", dotClass: "bg-sky-400" },
  { label: "Trial", countClass: "text-violet-600", columnClass: "border-violet-200 bg-violet-50/30", dotClass: "bg-violet-400" },
  { label: "Slipping", countClass: "text-amber-600", columnClass: "border-amber-200 bg-amber-50/40", dotClass: "bg-amber-400" },
];

const blankLead = (): LeadFormValues => ({ name: "", address: "", email: "", phone: "", source: "Walk-in" });

export const LeadsPage = () => {
  const [leads, setLeads] = useState<Lead[]>(getLeads);
  const [search, setSearch] = useState("");
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [form, setForm] = useState(blankLead());
  const [conversion, setConversion] = useState<LeadConversionValues>({ plan: "Monthly", photoName: "", idProofName: "", paid: true });

  const visibleLeads = useMemo(() => leads.filter((lead) => `${lead.name} ${lead.email} ${lead.phone}`.toLowerCase().includes(search.toLowerCase())), [leads, search]);

  const addLead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lead: Lead = { ...form, id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: "New" };
    const next = [lead, ...leads];
    setLeads(next);
    saveLeads(next);
    setForm(blankLead());
    setShowLeadForm(false);
  };

  const convertToMember = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedLead || !conversion.paid) return;
    saveMembers([{ ...selectedLead, id: crypto.randomUUID(), photoName: conversion.photoName, idProofName: conversion.idProofName, plan: conversion.plan, paid: true, joinedAt: new Date().toISOString(), status: "Active" as const }, ...getMembers()]);
    const nextLeads = leads.filter((lead) => lead.id !== selectedLead.id);
    setLeads(nextLeads);
    saveLeads(nextLeads);
    setSelectedLead(null);
  };

  return <div className="mx-auto max-w-[1400px] space-y-5">
    <div className="flex flex-col gap-4 border-b border-border pb-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h2 className="text-xl font-semibold text-heading">Leads</h2>
        <p className="mt-1 text-sm text-body">All prospective customers of the business.</p>
      </div>
      <LeadFilter setShowLeadForm={setShowLeadForm}></LeadFilter>
    </div>
    <LeadSearch search={search} setSearch={setSearch}></LeadSearch>

    <div className="grid min-h-[560px] gap-3 overflow-x-auto pb-2 md:grid-cols-2 xl:grid-cols-4">
      {statuses.map((status) => {
        const columnLeads = visibleLeads.filter((lead) => lead.status === status.label);
        return (
          <section key={status.label} className={`min-w-72 rounded-2xl border p-3 ${status.columnClass}`}>
            <header className="flex items-center justify-between px-1 pb-3">
              <div className="flex items-center gap-2">
                <span className={`size-3 rounded-full ring-4 ring-white/70 ${status.dotClass}`} />
                <h3 className="text-sm font-semibold text-heading">{status.label}</h3>
                <span className={`text-xs font-medium ${status.countClass}`}>{columnLeads.length}</span>
              </div>
              <button type="button" aria-label={`${status.label} column options`} className="rounded-md p-1 text-body hover:bg-white">
                <MoreVertical size={17} aria-hidden="true" />
              </button>
            </header>
            <div className="space-y-3 gap-2 flex flex-col">{columnLeads.map((lead) =>
              <LeadCard key={lead.id} lead={lead} onConvert={() => setSelectedLead(lead)} />)}
              {columnLeads.length === 0 && <div className="rounded-xl border border-dashed border-border bg-white/40 p-8 text-center text-xs text-muted">No leads here</div>}
            </div>
          </section>
        );
      })}
    </div>

    {showLeadForm && <LeadForm form={form} setForm={setForm} onSubmit={addLead} onClose={() => setShowLeadForm(false)} />}

    {selectedLead && <LeadConversionForm lead={selectedLead} conversion={conversion} setConversion={setConversion} onSubmit={convertToMember} onClose={() => setSelectedLead(null)} />}
  </div>;
};


