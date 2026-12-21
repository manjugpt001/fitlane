import { CheckInChart } from "../components/CheckInChart";
import { RecentMemberActivity } from "../components/RecentMemberActivity";
import { StatCard } from "../../../components/common/StatCard";

const quickStats = [
  ["New Signups", "38"],
  ["Class Attendance", "89%"],
  ["Membership Renewals", "105"],
  ["Trainer Bookings", "56"],
];

export const DashboardPage = () => {
  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <div className="grid gap-3 md:grid-cols-2">
        <StatCard label="Total Revenue" value="$124,560" change="+12.3% this month" accent="primary" variant="featured" />
        <StatCard label="Active Members" value="1,482" change="+4.8% growth" accent="secondary" variant="featured" />
      </div>

      <div className="grid gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(230px,1fr)]">
        <CheckInChart />
        <div className="grid grid-cols-2 gap-3">
          {quickStats.map(([label, value]) => (
            <StatCard key={label} label={label} value={value} variant="small" />
          ))}
        </div>
      </div>

      <RecentMemberActivity />
    </div>
  );
};
