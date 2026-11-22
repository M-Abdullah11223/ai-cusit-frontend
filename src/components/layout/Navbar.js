
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  House,
  ScanEye,
  Clock3,
  Settings2,
  Aperture,
  ChevronDown,
} from "lucide-react";

const navigation = [
  { name: "Home", icon: House, href: "/" },
  { name: "Detection", icon: ScanEye, href: "/detection" },
  { name: "History", icon: Clock3, href: "/history" },
  { name: "Settings", icon: Settings2, href: "/settings" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = () => {
    setMenuOpen(false);
  };

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Desktop vertical navigation */}
      <nav
        className="hero-glass vision-sidebar rounded-[23px] fixed left-6 top-1/2 z-50 -translate-y-1/2"
        aria-label="Main navigation"
      >
        <a
          href="/"
          className="vision-logo"
          aria-label="VISION.AI home"
        >
          <Aperture size={23} strokeWidth={1.7} />
        </a>

        <div className="vision-nav-divider" />

        <div className="vision-nav-items">
          {navigation.map((item) => {
            const Icon = item.icon;
            const selected = isActive(item.href);

            return (
              <a
                key={item.name}
                href={item.href}
                title={item.name}
                aria-label={item.name}
                aria-current={selected ? "page" : undefined}
                onClick={navigate}
                className={`vision-nav-link ${
                  selected ? "active" : ""
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="vision-active-indicator"
                    className="vision-active-indicator"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <Icon size={21} strokeWidth={1.7} />
              </a>
            );
          })}
        </div>
      </nav>

      {/* Floating mobile navigation */}
      <nav
        className="hero-glass fixed left-3 right-3 top-3 z-[60] mx-auto box-border flex w-auto max-w-none items-center justify-between gap-2 rounded-[20px] px-3 py-2.5 md:hidden"
        style={{
          position: "fixed",
          left: "12px",
          right: "12px",
          top: "12px",
          width: "auto",
          maxWidth: "none",
          boxSizing: "border-box",
        }}
        aria-label="Mobile navigation"
      >
        <div className="hero-glass-content box-border w-full min-w-0">

          {/* Brand, online status and toggle */}
          <div className="flex w-full min-w-0 items-center justify-between gap-2">
            <a
              href="/"
              onClick={navigate}
              className="flex min-w-0 shrink items-center gap-2"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E0640A]/30 bg-[#E0640A]/10 text-[#E0640A]">
                <Aperture size={21} strokeWidth={1.7} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold tracking-tight text-white">
                  VISION<span className="text-[#E0640A]">.AI</span>
                </p>

                <p className="whitespace-nowrap text-[8px] tracking-[0.15em] text-[#A6A19C]">
                  INTELLIGENT VISION
                </p>
              </div>
            </a>

            {/* Right-side controls */}
            <div className="flex shrink-0 items-center gap-2">
              <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2.5 py-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />

                <span className="text-[9px] font-medium tracking-wider text-emerald-300">
                  ONLINE
                </span>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={
                  menuOpen ? "Close navigation" : "Open navigation"
                }
                aria-expanded={menuOpen}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E0640A]/25 bg-[#E0640A]/[0.09] text-[#F28A3B] transition-colors duration-300 hover:bg-[#E0640A]/20 active:scale-95"
              >
                <motion.span
                  animate={{ rotate: menuOpen ? 180 : 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 22,
                  }}
                  className="flex"
                >
                  <ChevronDown size={19} strokeWidth={1.8} />
                </motion.span>
              </button>
            </div>
          </div>

          {/* Animated dropdown */}
          <AnimatePresence initial={false}>
            {menuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0, y: -8 }}
                animate={{ height: "auto", opacity: 1, y: 0 }}
                exit={{ height: 0, opacity: 0, y: -8 }}
                transition={{
                  height: {
                    duration: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: { duration: 0.2 },
                  y: { duration: 0.25, ease: "easeOut" },
                }}
                className="overflow-hidden"
              >
                {/* Darker mobile dropdown panel */}
                <div className="mt-3 overflow-hidden rounded-2xl border border-[#E0640A]/20 bg-[#171411]/[0.97] px-2 pb-2 pt-2 shadow-[0_16px_45px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
                  <div className="mb-2 border-b border-white/10 px-2 pb-3">
                    <span className="text-[9px] font-medium tracking-[0.2em] text-[#E6A078]">
                      NAVIGATION
                    </span>
                  </div>

                  {navigation.map((item) => {
                    const Icon = item.icon;
                    const selected = isActive(item.href);

                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={navigate}
                        aria-current={selected ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-200 ${
                          selected
                            ? "border border-[#E0640A]/20 bg-[#E0640A]/10 text-[#F28A3B]"
                            : "text-[#C6C1BC] hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        <Icon size={19} strokeWidth={1.7} />

                        <span className="text-sm font-medium">
                          {item.name}
                        </span>

                        {selected && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#E0640A]" />
                        )}
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </>
  );
}
