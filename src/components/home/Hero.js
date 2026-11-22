
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ScanEye } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32 md:px-12">

      {/* Ambient orange lighting */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#E0640A]/10 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* Hero text */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
            <ScanEye size={15} className="text-[#E0640A]" />
            <span className="text-xs tracking-wider text-[#BDBDBA]">
              INTELLIGENT COMPUTER VISION
            </span>
          </div>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            See more.
            <br />
            <span className="text-[#E0640A]">Understand</span>
            <br />
            your world.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#96918C] md:text-lg">
            Experience intelligent object detection that helps
            you understand the world around you through AI-powered
            computer vision.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/detect"
              className="primary-button"
            >
              Start Detection
              <ArrowRight size={18} />
            </Link>

            <Link
              href="#technology"
              className="rounded-full border border-white/15 px-6 py-4 text-sm text-[#BDBDBA] transition hover:border-[#E0640A]/50 hover:text-white"
            >
              Explore Technology
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap gap-8 border-t border-white/10 pt-7">
            <div>
              <p className="text-2xl font-semibold">80</p>
              <p className="mt-1 text-xs text-[#96918C]">
                Object categories
              </p>
            </div>

            <div>
              <p className="text-2xl font-semibold">AI</p>
              <p className="mt-1 text-xs text-[#96918C]">
                YOLO-powered
              </p>
            </div>

            <div>
              <p className="text-2xl font-semibold">CPU</p>
              <p className="mt-1 text-xs text-[#96918C]">
                Local processing
              </p>
            </div>
          </div>
        </motion.div>

        {/* AI Vision visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center"
        >
          <div className="absolute inset-[8%] rounded-full border border-white/[0.07]" />
          <div className="absolute inset-[17%] rounded-full border border-[#E0640A]/20" />

          <div className="absolute h-[75%] w-[75%] rounded-full bg-[#E0640A]/10 blur-[70px]" />

          <div className="relative flex h-[66%] w-[66%] items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#57504A]/70 via-[#24211F] to-[#0B0807] shadow-[inset_0_0_60px_rgba(255,255,255,0.04),0_20px_100px_rgba(224,100,10,0.12)]">

            <div className="absolute inset-[9%] rounded-full border border-white/[0.08]" />

            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#E0640A]/40 bg-[#E0640A]/10 shadow-[0_0_65px_rgba(224,100,10,0.25)] sm:h-32 sm:w-32">
              <div className="h-12 w-12 rounded-full bg-[#E0640A] shadow-[0_0_35px_#E0640A] sm:h-16 sm:w-16" />
            </div>

            <div className="absolute bottom-[15%] h-px w-[70%] bg-gradient-to-r from-transparent via-[#E0640A]/60 to-transparent" />
          </div>

          <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#2B2926]/80 px-5 py-3 text-xs tracking-[0.2em] text-[#BDBDBA] backdrop-blur-xl">
            <span className="mr-2 text-[#E0640A]">●</span>
            VISION SYSTEM ACTIVE
          </div>
        </motion.div>

      </div>
    </section>
  );
}
