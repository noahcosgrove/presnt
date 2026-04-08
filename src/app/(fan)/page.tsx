import Link from "next/link";

const upcomingShows = [
  {
    id: 1,
    artist: "The Midnight",
    venue: "Brooklyn Steel",
    date: "Apr 12",
    points: 500,
    image: "TM",
  },
  {
    id: 2,
    artist: "Cigarettes After Sex",
    venue: "Webster Hall",
    date: "Apr 18",
    points: 400,
    image: "CA",
  },
  {
    id: 3,
    artist: "Bon Iver",
    venue: "Radio City Music Hall",
    date: "Apr 24",
    points: 750,
    image: "BI",
  },
];

const recentRewards = [
  { id: 1, label: "Early Access", show: "The Midnight", pts: "+500" },
  { id: 2, label: "Free Drink", show: "Muna", pts: "+250" },
  { id: 3, label: "Meet & Greet", show: "Sylvan Esso", pts: "+1200" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-full bg-presnt-bg">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-14 pb-4">
        <div>
          <p className="text-presnt-muted text-xs tracking-widest uppercase font-medium">
            Welcome back
          </p>
          <h1 className="font-heading text-4xl tracking-wider text-presnt-text leading-none mt-0.5">
            Hey, Noah
          </h1>
        </div>
        <button className="relative w-10 h-10 flex items-center justify-center rounded-full bg-presnt-card border border-presnt-border">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"
              stroke="#f4efe6"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-presnt-accent rounded-full" />
        </button>
      </header>

      {/* Points Card */}
      <div className="mx-5 mb-6">
        <div className="rounded-2xl bg-presnt-card border border-presnt-border p-5 relative overflow-hidden">
          {/* Glow effect */}
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-presnt-accent opacity-10 blur-2xl" />
          <div className="flex items-start justify-between">
            <div>
              <p className="text-presnt-muted text-xs tracking-widest uppercase font-medium">
                Total Points
              </p>
              <p className="font-heading text-5xl text-presnt-accent tracking-wider mt-1">
                4,820
              </p>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-xs text-presnt-muted font-medium">
                  12 shows attended
                </span>
                <span className="text-presnt-border">·</span>
                <span className="text-xs text-presnt-muted font-medium">
                  🔥 8 streak
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="px-2.5 py-1 rounded-full bg-presnt-accent/15 border border-presnt-accent/30 text-presnt-accent text-xs font-heading tracking-widest">
                GOLD TIER
              </span>
            </div>
          </div>
          {/* Tier progress */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-presnt-muted font-medium">
                Progress to Platinum
              </span>
              <span className="text-[11px] text-presnt-text font-medium">
                4,820 / 7,500
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-presnt-border overflow-hidden">
              <div
                className="h-full rounded-full bg-presnt-accent"
                style={{ width: "64%" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Live Show CTA */}
      <Link href="/live" className="mx-5 mb-6">
        <div className="rounded-2xl bg-presnt-accent/10 border border-presnt-accent/40 p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-presnt-accent/20 border border-presnt-accent/40 flex items-center justify-center flex-shrink-0">
            <span className="w-3 h-3 rounded-full bg-presnt-accent animate-pulse" />
          </div>
          <div className="flex-1">
            <p className="font-heading text-presnt-accent tracking-widest text-sm">
              SHOW DETECTED NEARBY
            </p>
            <p className="text-presnt-text text-xs mt-0.5 font-medium">
              The Midnight · Brooklyn Steel · Tonight
            </p>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18l6-6-6-6"
              stroke="#e8a020"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </Link>

      {/* Upcoming Shows */}
      <div className="px-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-heading text-xl tracking-widest text-presnt-text">
            Upcoming Shows
          </h2>
          <button className="text-presnt-accent text-xs font-medium tracking-wide">
            See all
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {upcomingShows.map((show) => (
            <div
              key={show.id}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-presnt-card border border-presnt-border"
            >
              <div className="w-11 h-11 rounded-xl bg-presnt-bg flex items-center justify-center flex-shrink-0 border border-presnt-border">
                <span className="font-heading text-presnt-accent text-sm tracking-widest">
                  {show.image}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-presnt-text text-sm font-semibold truncate">
                  {show.artist}
                </p>
                <p className="text-presnt-muted text-xs mt-0.5">
                  {show.venue} · {show.date}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-presnt-accent text-xs font-heading tracking-wider">
                  +{show.points}
                </p>
                <p className="text-presnt-muted text-[10px] mt-0.5">pts</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Rewards */}
      <div className="px-5 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-heading text-xl tracking-widest text-presnt-text">
            Recent Rewards
          </h2>
        </div>
        <div className="flex flex-col gap-2">
          {recentRewards.map((reward) => (
            <div
              key={reward.id}
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-presnt-card border border-presnt-border"
            >
              <div>
                <p className="text-presnt-text text-sm font-medium">
                  {reward.label}
                </p>
                <p className="text-presnt-muted text-xs mt-0.5">{reward.show}</p>
              </div>
              <span className="text-presnt-accent font-heading tracking-widest text-sm">
                {reward.pts}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
