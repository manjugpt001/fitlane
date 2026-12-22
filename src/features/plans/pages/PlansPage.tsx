import { Check, CircleDollarSign } from "lucide-react";
import type { Plan } from "../../gym/types";

const plans: Plan[] = [
  { duration: "Monthly", price: "₹1,500", description: "Flexible access for members who prefer month-to-month billing." },
  { duration: "Quarterly", price: "₹4,000", description: "A three-month commitment with a better monthly value.", highlighted: true },
  { duration: "Half-yearly", price: "₹7,500", description: "Six months of consistent training and progress." },
  { duration: "Yearly", price: "₹12,000", description: "Best value for members committed to a full year." },
];

export const PlansPage = () => (
  <div className="mx-auto max-w-[1200px] space-y-6">
    <div><h2 className="text-xl font-semibold text-heading">Membership plans</h2><p className="mt-1 text-sm text-body">Choose a plan when converting a paid lead into a member.</p></div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {plans.map((plan) => <article key={plan.duration} className={`relative rounded-2xl border bg-card-default p-5 ${plan.highlighted ? "border-primary shadow-[0_0_20px_rgb(168_85_247_/_0.18)]" : "border-border"}`}>
        {plan.highlighted && <span className="absolute right-4 top-4 rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary">Most popular</span>}
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary"><CircleDollarSign size={20} aria-hidden="true" /></span>
        <h3 className="mt-5 font-semibold text-heading">{plan.duration}</h3><p className="mt-2 text-2xl font-semibold text-heading">{plan.price}</p><p className="mt-2 min-h-12 text-sm leading-5 text-body">{plan.description}</p>
        <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-secondary-default"><Check size={15} aria-hidden="true" />Available for new members</div>
      </article>)}
    </div>
    <section className="rounded-xl border border-border bg-card-default p-5"><h3 className="font-semibold text-heading">How conversion works</h3><p className="mt-2 text-sm text-body">Add an enquiry in Leads, then convert it after the member selects one of these plans and payment is received. Photo and ID proof are collected during conversion.</p></section>
  </div>
);
