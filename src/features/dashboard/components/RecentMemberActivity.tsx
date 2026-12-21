const members = [
  ["Sarah L.", "Active", "Premium", "10:45 AM", "$149.00"],
  ["Alex R.", "Joined", "Premium", "10:45 AM", "$149.00"],
  ["James D.", "Active", "Standard", "10:45 AM", "$149.00"],
  ["Maya K.", "Joined", "Standard", "10:56 AM", "$149.00"],
  ["Ethan B.", "Joined", "Premium", "10:56 AM", "$149.00"],
];

export const RecentMemberActivity = () => {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card-default">
      <h2 className="px-4 pt-4 text-base font-semibold text-heading">Recent Member Activity</h2>
      <div className="overflow-x-auto p-3 sm:p-4">
        <table className="w-full min-w-[650px] text-left text-xs">
          <thead className="text-muted">
            <tr><th className="pb-3 font-normal">Member</th><th className="pb-3 font-normal">Status</th><th className="pb-3 font-normal">Type</th><th className="pb-3 font-normal">Last Scan</th><th className="pb-3 font-normal">Revenue</th></tr>
          </thead>
          <tbody className="text-body">
            {members.map(([name, status, type, scan, revenue]) => (
              <tr key={name} className="border-t border-border/70">
                <td className="py-3 text-heading"><span className="mr-2 inline-flex size-4 items-center justify-center rounded-full border border-body">◉</span>{name}</td>
                <td className="py-3"><span className="inline-block min-w-28 rounded-md bg-secondary-default px-3 py-1 text-center text-xs text-background">{status}</span></td>
                <td className="py-3">{type}</td><td className="py-3">{scan}</td><td className="py-3 text-heading">{revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
