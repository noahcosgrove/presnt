const venues = [
  {
    id: 1,
    name: "Brooklyn Steel",
    location: "Brooklyn, NY",
    distance: "0.4 mi",
    show: "The Midnight",
    date: "Tonight",
    pts: 500,
    hot: true,
  },
  {
    id: 2,
    name: "Webster Hall",
    location: "Manhattan, NY",
    distance: "1.2 mi",
    show: "Cigarettes After Sex",
    date: "Apr 18",
    pts: 400,
    hot: false,
  },
  {
    id: 3,
    name: "Radio City Music Hall",
    location: "Manhattan, NY",
    distance: "2.1 mi",
    show: "Bon Iver",
    date: "Apr 24",
    pts: 750,
    hot: false,
  },
  {
    id: 4,
    name: "Elsewhere",
    location: "Brooklyn, NY",
    distance: "2.8 mi",
    show: "Soccer Mommy",
    date: "Apr 30",
    pts: 350,
    hot: false,
  },
  {
    id: 5,
    name: "Terminal 5",
    location: "Manhattan, NY",
    distance: "3.4 mi",
    show: "Sylvan Esso",
    date: "May 3",
    pts: 450,
    hot: false,
  },
];

export default function FindPage() {
  return (
    <div className="flex flex-col min-h-full bg-presnt-bg">
      {/* Header */}
      <header className="px-5 pt-14 pb-4">
        <p className="text-presnt-muted text-xs tracking-widest uppercase font-medium">
          Presnt-Enabled Venues
        </p>
        <h1 className="font-heading text-4xl tracking-wider text-presnt-text leading-none mt-0.5">
          Find Shows
        </h1>
      </header>

      {/* Search bar */}
      <div className="px-5 mb-4">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-presnt-card border border-presnt-border">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle
              cx="11"
              cy="11"
              r="7"
              stroke="#666666"
              strokeWidth="1.75"
            />
            <path
              d="M16.5 16.5L21 21"
              stroke="#666666"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-presnt-muted text-sm font-medium">
            Search artists, venues…
          </span>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="mx-5 mb-5 rounded-2xl overflow-hidden border border-presnt-border relative h-48">
        {/* Faux map grid */}
        <div className="absolute inset-0 bg-presnt-card">
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(#2a2a2a 1px, transparent 1px), linear-gradient(90deg, #2a2a2a 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* Fake roads */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-presnt-border opacity-60" />
          <div className="absolute top-1/3 left-0 right-0 h-px bg-presnt-border opacity-40" />
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-presnt-border opacity-60" />
          <div className="absolute left-1/3 top-0 bottom-0 w-px bg-presnt-border opacity-40" />
          {/* Venue dots */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-5 h-5 rounded-full bg-presnt-accent shadow-lg shadow-presnt-accent/40 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-presnt-bg" />
            </div>
          </div>
          <div className="absolute top-[40%] left-[35%]">
            <div className="w-3.5 h-3.5 rounded-full bg-presnt-accent/60 border border-presnt-accent" />
          </div>
          <div className="absolute top-[60%] left-[65%]">
            <div className="w-3.5 h-3.5 rounded-full bg-presnt-accent/60 border border-presnt-accent" />
          </div>
          {/* User location */}
          <div className="absolute bottom-4 right-4">
            <div className="w-4 h-4 rounded-full bg-blue-400 border-2 border-presnt-bg shadow-lg shadow-blue-400/40" />
          </div>
        </div>
        {/* Map label */}
        <div className="absolute top-3 left-3 px-2 py-1 rounded-lg bg-presnt-bg/80 backdrop-blur-sm border border-presnt-border">
          <p className="text-presnt-muted text-[10px] uppercase tracking-widest font-medium">
            New York, NY
          </p>
        </div>
      </div>

      {/* Filter chips */}
      <div className="px-5 mb-4 flex gap-2 overflow-x-auto no-scrollbar">
        {["All Shows", "Tonight", "This Week", "Near Me"].map(
          (filter, i) => (
            <button
              key={filter}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border ${
                i === 0
                  ? "bg-presnt-accent text-presnt-bg border-presnt-accent"
                  : "bg-presnt-card text-presnt-muted border-presnt-border"
              }`}
            >
              {filter}
            </button>
          )
        )}
      </div>

      {/* Venue list */}
      <div className="px-5 flex flex-col gap-3">
        {venues.map((venue) => (
          <div
            key={venue.id}
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-presnt-card border border-presnt-border"
          >
            {/* Distance indicator */}
            <div className="flex flex-col items-center gap-0.5 flex-shrink-0 w-10">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                  fill={venue.hot ? "#e8a020" : "#2a2a2a"}
                  stroke={venue.hot ? "#e8a020" : "#666666"}
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="9" r="2" fill={venue.hot ? "#080808" : "#666666"} />
              </svg>
              <span className="text-presnt-muted text-[9px] font-medium">
                {venue.distance}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <p className="text-presnt-text text-sm font-semibold truncate">
                  {venue.name}
                </p>
                {venue.hot && (
                  <span className="flex-shrink-0 px-1.5 py-0.5 rounded-full bg-presnt-accent/15 text-presnt-accent text-[9px] font-heading tracking-widest border border-presnt-accent/30">
                    TONIGHT
                  </span>
                )}
              </div>
              <p className="text-presnt-muted text-xs truncate">{venue.show}</p>
              <p className="text-presnt-muted text-[10px] mt-0.5">
                {venue.location} · {venue.date}
              </p>
            </div>

            <div className="flex flex-col items-end flex-shrink-0">
              <span className="text-presnt-accent font-heading text-base tracking-wider">
                +{venue.pts}
              </span>
              <span className="text-presnt-muted text-[10px]">pts</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
