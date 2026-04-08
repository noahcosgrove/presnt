const TIERS = [
  { name: "Bronze", min: 0, max: 1000, color: "#cd7f32" },
  { name: "Silver", min: 1000, max: 2500, color: "#c0c0c0" },
  { name: "Gold", min: 2500, max: 7500, color: "#e8a020" },
  { name: "Platinum", min: 7500, max: 15000, color: "#b4f2ff" },
];

const USER_POINTS = 4820;
const currentTier = TIERS.find(
  (t) => USER_POINTS >= t.min && USER_POINTS < t.max
)!;
const nextTier = TIERS[TIERS.indexOf(currentTier) + 1];
const tierProgress =
  (USER_POINTS - currentTier.min) / (currentTier.max - currentTier.min);

const showHistory = [
  { artist: "The Midnight", venue: "Brooklyn Steel", date: "Mar 28", pts: 520 },
  { artist: "Muna", venue: "Music Hall of Williamsburg", date: "Mar 14", pts: 310 },
  { artist: "Sylvan Esso", venue: "Elsewhere", date: "Feb 22", pts: 480 },
  { artist: "Japanese Breakfast", venue: "Terminal 5", date: "Feb 8", pts: 390 },
];

const perks = [
  { tier: "Gold", label: "Priority entry at partner venues", active: true },
  { tier: "Gold", label: "Free drink redemption (1x/show)", active: true },
  { tier: "Gold", label: "Early ticket access", active: true },
  { tier: "Platinum", label: "Meet & greet access", active: false },
  { tier: "Platinum", label: "Annual backstage pass", active: false },
];

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-full bg-presnt-bg">
      {/* Header */}
      <header className="px-5 pt-14 pb-6">
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-2xl bg-presnt-card border border-presnt-border flex items-center justify-center relative">
            <span className="font-heading text-2xl text-presnt-accent tracking-widest">
              NC
            </span>
            <div
              className="absolute -bottom-1.5 -right-1.5 px-2 py-0.5 rounded-full text-[9px] font-heading tracking-widest border"
              style={{
                background: `${currentTier.color}18`,
                borderColor: `${currentTier.color}55`,
                color: currentTier.color,
              }}
            >
              {currentTier.name.toUpperCase()}
            </div>
          </div>
          <div className="flex-1">
            <h1 className="font-heading text-3xl tracking-wider text-presnt-text leading-none">
              Noah Cosgrove
            </h1>
            <p className="text-presnt-muted text-xs font-medium mt-1">
              @noahcosgrove · Member since 2024
            </p>
          </div>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-presnt-card border border-presnt-border">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"
                stroke="#666666"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Stats grid */}
      <div className="px-5 mb-6 grid grid-cols-3 gap-2.5">
        {[
          { label: "Shows", value: "12" },
          { label: "Points", value: "4,820" },
          { label: "Streak", value: "8" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-presnt-card border border-presnt-border p-3 text-center"
          >
            <p className="font-heading text-3xl text-presnt-accent tracking-wider leading-none">
              {stat.value}
            </p>
            <p className="text-presnt-muted text-[10px] uppercase tracking-widest font-medium mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Tier Progress */}
      <div className="mx-5 mb-6 rounded-2xl bg-presnt-card border border-presnt-border p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="font-heading text-lg tracking-widest" style={{ color: currentTier.color }}>
              {currentTier.name}
            </span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="#666666" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {nextTier && (
              <span className="text-presnt-muted font-heading text-lg tracking-widest">
                {nextTier.name}
              </span>
            )}
          </div>
          <span className="text-presnt-text text-xs font-medium">
            {USER_POINTS.toLocaleString()} / {currentTier.max.toLocaleString()}
          </span>
        </div>
        <div className="h-2 rounded-full bg-presnt-border overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${tierProgress * 100}%`,
              background: currentTier.color,
            }}
          />
        </div>
        {nextTier && (
          <p className="text-presnt-muted text-xs mt-2 font-medium">
            {(nextTier.min - USER_POINTS).toLocaleString()} pts to{" "}
            <span style={{ color: nextTier.color }}>{nextTier.name}</span>
          </p>
        )}
      </div>

      {/* Tier Perks */}
      <div className="px-5 mb-6">
        <h2 className="font-heading text-xl tracking-widest text-presnt-text mb-3">
          Your Perks
        </h2>
        <div className="flex flex-col gap-2">
          {perks.map((perk) => (
            <div
              key={perk.label}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${
                perk.active
                  ? "bg-presnt-card border-presnt-border"
                  : "bg-presnt-card/50 border-presnt-border/50 opacity-50"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                  perk.active ? "bg-presnt-accent" : "bg-presnt-border"
                }`}
              >
                {perk.active ? (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="#080808"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="11" width="18" height="11" rx="2" stroke="#666" strokeWidth="1.75" />
                    <path d="M7 11V7a5 5 0 0110 0v4" stroke="#666" strokeWidth="1.75" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span className="text-presnt-text text-xs font-medium flex-1">
                {perk.label}
              </span>
              {!perk.active && (
                <span className="text-presnt-muted text-[10px] font-heading tracking-widest">
                  {perk.tier.toUpperCase()}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Show History */}
      <div className="px-5 pb-4">
        <h2 className="font-heading text-xl tracking-widest text-presnt-text mb-3">
          Show History
        </h2>
        <div className="flex flex-col gap-2.5">
          {showHistory.map((show, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-presnt-card border border-presnt-border"
            >
              <div className="w-9 h-9 rounded-lg bg-presnt-bg border border-presnt-border flex items-center justify-center flex-shrink-0">
                <span className="font-heading text-presnt-accent text-xs">
                  {show.artist.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-presnt-text text-xs font-semibold truncate">
                  {show.artist}
                </p>
                <p className="text-presnt-muted text-[10px] mt-0.5 truncate">
                  {show.venue} · {show.date}
                </p>
              </div>
              <span className="text-presnt-accent font-heading text-sm tracking-wider flex-shrink-0">
                +{show.pts}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
