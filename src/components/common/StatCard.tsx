interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  accent?: "primary" | "secondary";
  variant?: "featured" | "compact" | "small";
}

const accentClasses = {
  primary: "border-primary shadow-[0_0_18px_rgb(168_85_247_/_0.28)]",
  secondary: "border-secondary-default shadow-[0_0_18px_rgb(16_185_129_/_0.28)]",
};

export const StatCard = ({ label, value, change, accent = "primary", variant = "compact" }: StatCardProps) => (
  <article className={`rounded-xl bg-card-default ${variant === "featured" ? "border-2 p-5" : variant === "small" ? "border p-4" : "border p-5"} ${accentClasses[accent]}`}>
    <div className={`flex gap-4 ${variant === "featured" ? "items-center justify-between" : "flex-col"}`}>
      <div>
        <p className="text-xs text-body">{label}</p>
        <p className={`${variant === "featured" ? "mt-1 text-4xl" : variant === "small" ? "mt-2 text-2xl" : "mt-2 text-2xl"} font-semibold text-heading`}>{value}</p>
        {change && <p className="mt-1 text-xs text-body">{change}</p>}
      </div>
      {variant === "featured" && change && <span className="rounded-full bg-secondary-light px-3 py-1 text-sm font-semibold text-background">{change.split(" ")[0]}</span>}
    </div>
  </article>
);
