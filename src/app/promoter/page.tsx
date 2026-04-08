import Link from "next/link";

const returnRateData = [
  { month: "Oct", rate: 48 },
  { month: "Nov", rate: 55 },
  { month: "Dec", rate: 52 },
  { month: "Jan", rate: 61 },
  { month: "Feb", rate: 68 },
  { month: "Mar", rate: 74 },
];

const recentRedemptions = [
  { fan: "Noah C.", reward: "Free Drink", show: "The Midnight", time: "2m ago" },
  { fan: "Sarah M.", reward: "Early Access", show: "The Midnight", time: "5m ago" },
  { fan: "Jake T.", reward: "Meet & Greet", show: "The Midnight", time: "8m ago" },
  { fan: "Amy R.", reward: "Free Drink", show: "The Midnight", time: "12m ago" },
  { fan: "Chris P.", reward: "Exclusive Merch", show: "The Midnight", time: "15m ago" },
];

const maxRate = Math.max(...returnRateData.map((d) => d.rate));
const CHART_HEIGHT = 80;

export default function PromoterDashboard() {
  return (
    <div className="min-h-screen bg-presnt-bg text-presnt-text">
      <div className="max-w-2xl mx-auto px-5">
        {/* Header */}
        <header className="pt-12 pb-6 flex items-start justify-between">
          <div>
            <p className="text-presnt-muted text-xs tracking-widest uppercase font-medium">
              Promoter Dashboard
            </p>
            <h1 className="font-heading text-4xl tracking-wider text-presnt-text leading-none mt-1">
              Brooklyn Steel
            </h1>
            <p className="text-presnt-muted text-sm font-medium mt-1">
              The Midnight · Tonight, Apr 8
            </p>
          </div>
          <Link
            href="/"
            className="mt-1 text-presnt-accent text-xs font-medium flex items-center gap-1"
          >
            Fan App
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="#e8a020" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </Link>
        </header>

        {/* Live status banner */}
        <div className="rounded-2xl bg-presnt-accent/10 border border-presnt-accent/30 px-4 py-3 mb-6 flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-presnt-accent animate-pulse flex-shrink-0" />
          <div className="flex-1">
            <span className="text-presnt-accent text-xs font-heading tracking-widest">
              SHOW IN PROGRESS
            </span>
            <p className="text-presnt-text text-xs font-medium mt-0.5">
              Doors opened 47 minutes ago
            </p>
          </div>
          <span className="font-heading text-presnt-accent tracking-widest text-sm">
            47:12
          </span>
        </div>

        {/* KPI grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { label: "Active Fans", value: "847", delta: "+12%", up: true },
            { label: "Phone-Free", value: "71%", delta: "+8%", up: true },
            { label: "Engagement Score", value: "9.2", delta: "+0.4", up: true },
            { label: "Rewards Redeemed", value: "134", delta: "+23", up: true },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl bg-presnt-card border border-presnt-border p-4"
            >
              <p className="text-presnt-muted text-[10px] uppercase tracking-widest font-medium mb-2">
                {kpi.label}
              </p>
              <div className="flex items-end justify-between">
                <p className="font-heading text-4xl text-presnt-text tracking-wider leading-none">
                  {kpi.value}
                </p>
                <span
                  className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${
                    kpi.up
                      ? "text-emerald-400 bg-emerald-400/10"
                      : "text-red-400 bg-red-400/10"
                  }`}
                >
                  {kpi.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Fan return rate chart */}
        <div className="rounded-2xl bg-presnt-card border border-presnt-border p-5 mb-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-heading text-xl tracking-widest text-presnt-text">
                Fan Return Rate
              </h2>
              <p className="text-presnt-muted text-xs font-medium mt-0.5">
                % of fans returning to subsequent shows
              </p>
            </div>
            <div className="text-right">
              <p className="font-heading text-3xl text-presnt-accent tracking-wider leading-none">
                74%
              </p>
              <p className="text-emerald-400 text-[10px] font-medium mt-0.5">
                ↑ +26% vs baseline
              </p>
            </div>
          </div>
          {/* Bar chart */}
          <div className="flex items-end gap-2 h-24">
            {returnRateData.map((d, i) => {
              const barH = (d.rate / maxRate) * CHART_HEIGHT;
              const isLatest = i === returnRateData.length - 1;
              return (
                <div
                  key={d.month}
                  className="flex-1 flex flex-col items-center gap-1.5"
                >
                  <span className="text-[9px] font-heading tracking-widest text-presnt-muted">
                    {d.rate}%
                  </span>
                  <div className="w-full flex items-end" style={{ height: CHART_HEIGHT }}>
                    <div
                      className="w-full rounded-t-md transition-all"
                      style={{
                        height: barH,
                        background: isLatest ? "#e8a020" : "#2a2a2a",
                        borderTop: isLatest
                          ? "none"
                          : "1px solid #3a3a3a",
                      }}
                    />
                  </div>
                  <span
                    className={`text-[9px] font-medium tracking-widest ${
                      isLatest ? "text-presnt-accent" : "text-presnt-muted"
                    }`}
                  >
                    {d.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reward Redemptions */}
        <div className="rounded-2xl bg-presnt-card border border-presnt-border p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl tracking-widest text-presnt-text">
              Live Redemptions
            </h2>
            <span className="text-presnt-muted text-xs font-medium">
              Tonight
            </span>
          </div>
          <div className="flex flex-col divide-y divide-presnt-border">
            {recentRedemptions.map((r, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="w-8 h-8 rounded-lg bg-presnt-bg border border-presnt-border flex items-center justify-center flex-shrink-0">
                  <span className="font-heading text-presnt-accent text-xs">
                    {r.fan.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-presnt-text text-xs font-semibold">
                    {r.fan}
                  </p>
                  <p className="text-presnt-muted text-[10px] mt-0.5 truncate">
                    {r.reward} · {r.show}
                  </p>
                </div>
                <span className="text-presnt-muted text-[10px] flex-shrink-0">
                  {r.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sponsor CTA */}
        <div className="rounded-2xl border border-presnt-accent/30 bg-presnt-accent/5 p-5 mb-8">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-presnt-accent/15 border border-presnt-accent/30 flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  stroke="#e8a020"
                  strokeWidth="1.75"
                  fill="#e8a02022"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-presnt-accent font-heading tracking-widest text-sm">
                SPONSOR OPPORTUNITY
              </p>
              <p className="text-presnt-text text-xs font-medium mt-1 leading-relaxed">
                847 engaged fans tonight. Offer a branded reward to boost your
                visibility and earn co-branding across our app.
              </p>
              <button className="mt-3 px-4 py-2 rounded-xl bg-presnt-accent text-presnt-bg text-xs font-heading tracking-widest">
                CREATE SPONSOR REWARD
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
