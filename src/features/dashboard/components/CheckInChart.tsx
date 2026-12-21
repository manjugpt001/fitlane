const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const emeraldPoints = "16,174 82,112 148,142 214,56 280,134 346,96 412,76";
const purplePoints = "16,174 82,146 148,156 214,142 280,112 346,90 412,146";

export const CheckInChart = () => {
  return (
    <section className="min-w-0 rounded-xl bg-chart-background p-3 text-background sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium sm:text-base">Check-In Activity (Past 7 Days)</h2>
        <div className="flex gap-3 text-xs">
          <span className="text-secondary-default">● Emerald</span>
          <span className="text-primary">● Purple</span>
        </div>
      </div>

      <div className="relative mt-4 h-56">
        <div className="absolute inset-y-0 left-0 flex flex-col justify-between py-1 text-xs text-background/70">
          <span>200</span><span>150</span><span>100</span><span>50</span><span>0</span>
        </div>
        <svg viewBox="0 0 428 210" className="ml-7 h-full w-[calc(100%-1.75rem)] overflow-visible" role="img" aria-label="Check-in activity chart">
          {[18, 64, 110, 156, 202].map((y) => <line key={y} x1="0" y1={y} x2="412" y2={y} stroke="rgb(30 41 59 / 0.14)" />)}
          {labels.map((_, index) => <line key={index} x1={index * 66} y1="0" x2={index * 66} y2="202" stroke="rgb(30 41 59 / 0.12)" />)}
          <polyline points={`${emeraldPoints} 412,202 16,202`} fill="rgb(16 185 129 / 0.12)" stroke="none" />
          <polyline points={`${purplePoints} 412,202 16,202`} fill="rgb(168 85 247 / 0.10)" stroke="none" />
          <polyline points={emeraldPoints} fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points={purplePoints} fill="none" stroke="#7e22ce" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {emeraldPoints.split(" ").map((point) => { const [cx, cy] = point.split(","); return <circle key={`e-${point}`} cx={cx} cy={cy} r="4" fill="#10b981" stroke="#e9ddf9" strokeWidth="2" />; })}
          {purplePoints.split(" ").map((point) => { const [cx, cy] = point.split(","); return <circle key={`p-${point}`} cx={cx} cy={cy} r="4" fill="#7e22ce" stroke="#e9ddf9" strokeWidth="2" />; })}
        </svg>
        <div className="ml-7 flex justify-between text-xs text-background/80">
          {labels.map((label) => <span key={label}>{label}</span>)}
        </div>
      </div>
    </section>
  );
};
