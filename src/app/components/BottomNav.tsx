"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    href: "/",
    label: "Home",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z"
          stroke={active ? "#e8a020" : "#666666"}
          strokeWidth="1.75"
          strokeLinejoin="round"
          fill={active ? "#e8a02022" : "none"}
        />
        <path
          d="M9 21V13h6v8"
          stroke={active ? "#e8a020" : "#666666"}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/live",
    label: "Live",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="4"
          fill={active ? "#e8a020" : "#666666"}
        />
        <circle
          cx="12"
          cy="12"
          r="8"
          stroke={active ? "#e8a020" : "#666666"}
          strokeWidth="1.5"
          strokeOpacity="0.4"
          fill="none"
        />
        <circle
          cx="12"
          cy="12"
          r="11"
          stroke={active ? "#e8a020" : "#666666"}
          strokeWidth="1"
          strokeOpacity="0.2"
          fill="none"
        />
      </svg>
    ),
  },
  {
    href: "/find",
    label: "Find",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
          stroke={active ? "#e8a020" : "#666666"}
          strokeWidth="1.75"
          fill={active ? "#e8a02022" : "none"}
        />
        <circle
          cx="12"
          cy="9"
          r="2.5"
          stroke={active ? "#e8a020" : "#666666"}
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    ),
  },
  {
    href: "/profile",
    label: "Profile",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="8"
          r="4"
          stroke={active ? "#e8a020" : "#666666"}
          strokeWidth="1.75"
          fill={active ? "#e8a02022" : "none"}
        />
        <path
          d="M4 20c0-4 3.58-7 8-7s8 3 8 7"
          stroke={active ? "#e8a020" : "#666666"}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-presnt-card border-t border-presnt-border">
      <div className="flex items-center justify-around px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-1 px-4 py-1"
            >
              {item.icon(active)}
              <span
                className={`text-[10px] font-medium tracking-wider uppercase ${
                  active ? "text-presnt-accent" : "text-presnt-muted"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
