
"use client";

import { Aperture, CircleDot } from "lucide-react";

export default function Topbar() {
  return (
    <header className="fixed left-1/2 top-5 z-50 hidden w-[calc(100%-32px)] max-w-[1100px] -translate-x-1/2 md:block">
      <div className="hero-glass flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
        {/* Brand */}
        <a
          href="#home"
          className="relative z-10 flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E0640A]/30 bg-[#E0640A]/10 text-[#E0640A]">
            <Aperture size={23} strokeWidth={1.7} />
          </div>

          <div>
            <p className="text-base font-semibold tracking-tight">
              VISION<span className="text-[#E0640A]">.AI</span>
            </p>
            <p className="text-[9px] tracking-[0.18em] text-[#A6A19C]">
              INTELLIGENT VISION
            </p>
          </div>
        </a>

        {/* System status */}
        <div className="relative z-10 flex items-center">
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-2">
            <CircleDot size={12} className="text-emerald-400" />
            <span className="text-[10px] font-medium tracking-wider text-emerald-300">
              SYSTEM ONLINE
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
