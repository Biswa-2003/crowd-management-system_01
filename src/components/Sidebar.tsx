"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Maximize2, Power } from "lucide-react";
import React from "react";

type MenuItem = {
  name: string;
  icon: React.ElementType;
  path: string;
};

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems: MenuItem[] = [
    { name: "Overview", icon: Home, path: "/dashboard" },
    { name: "Crowd Entries", icon: Maximize2, path: "/entries" },
  ];

  const isActive = (path: string) =>
    pathname === path || (path === "/dashboard" && pathname === "/");

  const handleLogout = async () => {
    // optional API call
    // await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <aside className="relative w-[260px] shrink-0 overflow-hidden text-white h-full">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d5a5e] via-[#0b444a] to-[#062a33]" />

      {/* Geometric overlay */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.22]"
        viewBox="0 0 260 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="geo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9ff3ff" stopOpacity="0.25" />
            <stop offset="1" stopColor="#3dd6c6" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <path d="M-30 140 L150 -40 L300 120 L110 280 Z" fill="url(#geo)" />
        <path d="M-40 420 L100 240 L310 380 L130 560 Z" fill="url(#geo)" />
        <path d="M-20 760 L110 560 L320 720 L150 920 Z" fill="url(#geo)" />

        <g stroke="#d7fbff" strokeOpacity="0.22" strokeWidth="1">
          <path d="M-30 160 L160 -30 L320 140" />
          <path d="M-30 440 L115 250 L320 410" />
          <path d="M-30 780 L135 560 L320 740" />
          <path d="M10 0 L10 900" />
          <path d="M120 0 L120 900" />
          <path d="M230 0 L230 900" />
        </g>
      </svg>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col px-4 py-6">
        {/* Menu */}
        <nav className="mt-6 flex flex-col gap-2">
          {menuItems.map((item) => {
            const active = isActive(item.path);
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                href={item.path}
                className={[
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] transition",
                  active
                    ? "bg-white/15 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white",
                ].join(" ")}
              >
                <Icon
                  size={18}
                  className={active ? "text-white" : "text-white/70"}
                />
                <span className={active ? "font-semibold" : "font-medium"}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Logout pinned at bottom */}
        <div className="mt-auto pt-6 border-t border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-white/90 hover:bg-white/10 hover:text-white transition w-full"
          >
            <Power size={18} />
            <span className="text-[14px] font-medium">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
