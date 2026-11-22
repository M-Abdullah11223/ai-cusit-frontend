
import Link from "next/link";

import AIAgent from "@/components/AIAgent";
import Navbar from "@/components/layout/Navbar";
import Background from "@/components/Background";
import Topbar from "@/components/layout/Topbar";

import {
  Camera,
  Upload,
  ScanEye,
  Zap,
  Target,
  Image as ImageIcon,
  BrainCircuit,
  Scan,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const stats = [
  { label: "Detection Accuracy", value: "--", unit: "%", icon: Target },
  { label: "Inference Latency", value: "--", unit: "ms", icon: Zap },
  { label: "Objects Detected", value: "--", unit: "", icon: ScanEye },
];

const steps = [
  {
    number: "01",
    title: "Capture",
    description:
      "Upload an image or connect your camera to begin visual analysis.",
    icon: Camera,
    detail: "IMAGE INPUT",
  },
  {
    number: "02",
    title: "Analyze",
    description:
      "Our YOLO-powered detection model identifies objects in the scene.",
    icon: BrainCircuit,
    detail: "AI PROCESSING",
  },
  {
    number: "03",
    title: "Understand",
    description:
      "Explore detected objects, confidence scores, and their positions.",
    icon: Scan,
    detail: "VISUAL RESULTS",
  },
];

export default function Home() {
  return (
    <>
      <Background />

      <main
        id="home"
        className="relative z-10 min-h-screen overflow-hidden text-white"
      >
        <Navbar />
        <Topbar />

        {/* HERO SECTION */}
        <section className="relative flex items-center px-4 pt-[88px] pb-12 md:min-h-screen md:px-0 md:pt-36 md:pb-20 md:pl-28 md:pr-12">

          {/* Ambient lighting */}
          <div className="pointer-events-none absolute left-[45%] top-[15%] h-80 w-80 rounded-full bg-[#E0640A]/10 blur-[130px]" />

          {/* ================================================= */}
          {/* MOBILE HERO - PRESERVED FROM FIRST VERSION */}
          {/* ================================================= */}

          <div className="hero-glass mx-auto w-full max-w-[1500px] overflow-hidden rounded-[26px] md:hidden">

            <div className="hero-glass-content relative flex flex-col items-center gap-5 px-5 py-7 sm:px-10 sm:py-10">

              {/* HERO INTRODUCTION */}
              <div className="relative z-20 flex w-full max-w-4xl flex-col items-center text-center">

                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E0640A]/30 bg-[#E0640A]/[0.08] px-3 py-2 sm:mb-7 sm:gap-3 sm:px-4">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E0640A] opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E0640A]" />
                  </span>
                  <span className="text-[9px] font-medium tracking-[0.18em] text-[#E6A078] sm:text-xs">
                    AI-POWERED VISION SYSTEM
                  </span>
                </div>

                <h1 className="max-w-3xl text-[clamp(2.5rem,10vw,3.6rem)] font-semibold leading-[1] tracking-[-0.055em]">
                  See the World.
                  <span className="mt-1 block bg-gradient-to-r from-[#F5A15E] via-[#E0640A] to-[#A84B19] bg-clip-text text-transparent">
                    Understand It.
                  </span>
                </h1>

              </div>

              {/* ROBOT - MOBILE CENTER */}
              <div className="relative order-none -mt-6 flex h-[280px] w-full items-center justify-center sm:-mt-8 sm:h-[380px]">

                <div className="pointer-events-none absolute h-[75%] w-[75%] rounded-full bg-[#E0640A]/10 blur-[90px]" />

                <div className="pointer-events-none absolute h-[88%] w-[88%] max-w-[510px] rounded-full border border-[#E0640A]/20" />

                <div className="pointer-events-none absolute h-[76%] w-[76%] max-w-[440px] rounded-full border border-dashed border-[#E0640A]/25 [animation:spin_45s_linear_infinite]" />

                <div className="pointer-events-none absolute h-[63%] w-[63%] max-w-[370px] rounded-full border border-white/[0.09] shadow-[0_0_50px_rgba(224,100,10,0.08)]" />

                {/* Targeting markers */}
                <div className="pointer-events-none absolute left-[7%] top-[10%] h-6 w-6 rounded-tl-lg border-l-2 border-t-2 border-[#E0640A]/70" />

                <div className="pointer-events-none absolute right-[7%] top-[10%] h-6 w-6 rounded-tr-lg border-r-2 border-t-2 border-[#E0640A]/70" />

                <div className="pointer-events-none absolute bottom-[10%] left-[7%] h-6 w-6 rounded-bl-lg border-b-2 border-l-2 border-[#E0640A]/70" />

                <div className="pointer-events-none absolute bottom-[10%] right-[7%] h-6 w-6 rounded-br-lg border-b-2 border-r-2 border-[#E0640A]/70" />

                <div className="relative z-10 h-full w-full">
                  <AIAgent />
                </div>

                {/* System label */}
                <div className="absolute right-0 top-[18%] z-20 hidden rounded-xl border border-white/15 bg-[#17110E]/75 px-4 py-3 shadow-xl backdrop-blur-xl sm:block">
                  <p className="text-[10px] tracking-[0.18em] text-[#E0640A]">
                    VISION SYSTEM
                  </p>
                  <p className="mt-1 text-xs font-medium text-white">
                    Object Detection
                  </p>
                  <p className="mt-1 text-[10px] text-[#A6A19C]">
                    AI PROCESSING
                  </p>
                </div>

              </div>

              {/* PRESERVED SPACING - DESCRIPTION REMOVED */}
              <div className="relative z-20 h-[91px] w-full md:h-[91px]" />

              {/* INTELLIGENT VISION LABEL */}
              <div className="relative z-20 mt-3 rounded-full border border-[#E0640A]/25 bg-[#17110E]/75 px-3 py-1.5 backdrop-blur-xl sm:px-4 sm:py-2">
                <span className="flex items-center gap-2 whitespace-nowrap text-[9px] tracking-[0.15em] text-[#E6A078] sm:text-[10px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E0640A] shadow-[0_0_10px_#E0640A]" />
                  INTELLIGENT VISION
                </span>
              </div>

              {/* ACTION BUTTONS */}
              <div className="relative z-20 flex w-full flex-col items-center">

                <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">

                  <Link
                    href="/detection"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#F18A32] to-[#E0640A] px-6 py-3.5 text-sm font-semibold text-[#170D08] shadow-[0_8px_35px_rgba(224,100,10,0.24)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(224,100,10,0.38)] sm:w-auto sm:px-7 sm:py-4"
                  >
                    <Camera size={19} />
                    Launch Live Camera
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>

                  <Link
                    href="/detection"
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[0.055] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xl transition-all duration-300 hover:border-[#E0640A]/60 hover:bg-[#E0640A]/10 sm:w-auto sm:px-7 sm:py-4"
                  >
                    <Upload size={18} />
                    Upload Image
                  </Link>

                </div>

                {/* Project details */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-center text-[10px] text-[#A6A19C] sm:mt-8 sm:gap-3 sm:text-xs">
                  <ShieldCheck size={16} className="text-[#E0640A]" />
                  <span>Real-time computer vision</span>
                  <span className="text-white/20">•</span>
                  <span>YOLO-powered detection</span>
                </div>

              </div>

              {/* PERFORMANCE STATS */}
              <div className="mt-3 grid w-full grid-cols-3 border-t border-white/10 pt-5 sm:mt-5 sm:pt-7">

                {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className={`flex flex-col gap-2 ${
                        index !== 0
                          ? "border-l border-white/10 pl-3 sm:pl-6"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-2 text-[#E0640A]">
                        <Icon size={17} />
                        <span className="hidden text-[10px] tracking-wider text-[#A6A19C] sm:block">
                          {stat.label}
                        </span>
                      </div>

                      <span className="text-xl font-semibold tracking-tight sm:text-3xl">
                        {stat.value}
                        <span className="ml-1 text-sm text-[#E0640A] sm:text-base">
                          {stat.unit}
                        </span>
                      </span>

                      <span className="text-[9px] text-[#8E8984] sm:hidden">
                        {stat.label}
                      </span>
                    </div>
                  );
                })}

              </div>

            </div>
          </div>

          {/* ================================================= */}
          {/* DESKTOP HERO - PRESERVED FROM SECOND VERSION */}
          {/* ================================================= */}

          <div className="hidden md:block hero-glass mx-auto w-full max-w-[1500px] overflow-hidden rounded-[38px]">

            <div className="hero-glass-content relative grid grid-cols-1 items-center gap-5 px-12 py-12 md:min-h-[690px] md:grid-cols-2 md:px-12 md:py-12 lg:px-16">

              {/* ROBOT - DESKTOP RIGHT */}
              <div className="relative order-2 flex h-[570px] w-full items-center justify-center">

                <div className="pointer-events-none absolute h-[75%] w-[75%] rounded-full bg-[#E0640A]/10 blur-[90px]" />

                <div className="pointer-events-none absolute h-[88%] w-[88%] max-w-[510px] rounded-full border border-[#E0640A]/20" />

                <div className="pointer-events-none absolute h-[76%] w-[76%] max-w-[440px] rounded-full border border-dashed border-[#E0640A]/25 [animation:spin_45s_linear_infinite]" />

                <div className="pointer-events-none absolute h-[63%] w-[63%] max-w-[370px] rounded-full border border-white/[0.09] shadow-[0_0_50px_rgba(224,100,10,0.08)]" />

                {/* Targeting markers */}
                <div className="pointer-events-none absolute left-[10%] top-[17%] h-8 w-8 rounded-tl-lg border-l-2 border-t-2 border-[#E0640A]/70" />

                <div className="pointer-events-none absolute right-[10%] top-[17%] h-8 w-8 rounded-tr-lg border-r-2 border-t-2 border-[#E0640A]/70" />

                <div className="pointer-events-none absolute bottom-[14%] left-[10%] h-8 w-8 rounded-bl-lg border-b-2 border-l-2 border-[#E0640A]/70" />

                <div className="pointer-events-none absolute bottom-[14%] right-[10%] h-8 w-8 rounded-br-lg border-b-2 border-r-2 border-[#E0640A]/70" />

                <div className="relative z-10 h-full w-full">
                  <AIAgent />
                </div>

                {/* System label */}
                <div className="absolute right-0 top-[18%] z-20 hidden rounded-xl border border-white/15 bg-[#17110E]/75 px-4 py-3 shadow-xl backdrop-blur-xl sm:block">
                  <p className="text-[10px] tracking-[0.18em] text-[#E0640A]">
                    VISION SYSTEM
                  </p>
                  <p className="mt-1 text-xs font-medium text-white">
                    Object Detection
                  </p>
                  <p className="mt-1 text-[10px] text-[#A6A19C]">
                    AI PROCESSING
                  </p>
                </div>

                <div className="absolute bottom-2 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#E0640A]/25 bg-[#17110E]/75 px-4 py-2 backdrop-blur-xl">
                  <span className="flex items-center gap-2 whitespace-nowrap text-[10px] tracking-[0.15em] text-[#E6A078]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E0640A] shadow-[0_0_10px_#E0640A]" />
                    INTELLIGENT VISION
                  </span>
                </div>

              </div>

              {/* LEFT: HERO CONTENT */}
              <div className="relative z-20 order-1 flex flex-col items-start justify-center">

                <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#E0640A]/30 bg-[#E0640A]/[0.08] px-4 py-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E0640A] opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E0640A]" />
                  </span>
                  <span className="text-xs font-medium tracking-[0.18em] text-[#E6A078]">
                    AI-POWERED VISION SYSTEM
                  </span>
                </div>

                <h1 className="max-w-2xl text-[clamp(3rem,6vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
                  See the World.
                  <span className="mt-2 block bg-gradient-to-r from-[#F5A15E] via-[#E0640A] to-[#A84B19] bg-clip-text text-transparent">
                    Understand It.
                  </span>
                </h1>

                <p className="mt-7 max-w-lg text-base leading-8 text-[#BDBDBA] lg:text-lg">
                  Advanced object detection powered by artificial
                  intelligence. Experience real-time visual analysis
                  designed to make the world more accessible.
                </p>

                {/* ACTION BUTTONS */}
                <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap md:gap-4">

                  <Link
                    href="/detection"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#F18A32] to-[#E0640A] px-6 py-3.5 text-sm font-semibold text-[#170D08] shadow-[0_8px_35px_rgba(224,100,10,0.24)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(224,100,10,0.38)] sm:w-auto md:px-7 md:py-4"
                  >
                    <Camera size={19} />
                    Launch Live Camera
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>

                  <Link
                    href="/detection"
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[0.055] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xl transition-all duration-300 hover:border-[#E0640A]/60 hover:bg-[#E0640A]/10 sm:w-auto md:px-7 md:py-4"
                  >
                    <Upload size={18} />
                    Upload Image
                  </Link>

                </div>

                {/* Project details */}
                <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-[#A6A19C]">
                  <ShieldCheck size={16} className="text-[#E0640A]" />
                  <span>Real-time computer vision</span>
                  <span className="text-white/20">•</span>
                  <span>YOLO-powered detection</span>
                </div>

                {/* PERFORMANCE STATS */}
                <div className="mt-12 grid w-full grid-cols-3 border-t border-white/10 pt-7">

                  {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                      <div
                        key={stat.label}
                        className={`flex flex-col gap-2 ${
                          index !== 0
                            ? "border-l border-white/10 pl-3 sm:pl-6"
                            : ""
                        }`}
                      >
                        <div className="flex items-center gap-2 text-[#E0640A]">
                          <Icon size={17} />
                          <span className="hidden text-[10px] tracking-wider text-[#A6A19C] sm:block">
                            {stat.label}
                          </span>
                        </div>

                        <span className="text-xl font-semibold tracking-tight sm:text-3xl">
                          {stat.value}
                          <span className="ml-1 text-sm text-[#E0640A] sm:text-base">
                            {stat.unit}
                          </span>
                        </span>

                        <span className="text-[9px] text-[#8E8984] sm:hidden">
                          {stat.label}
                        </span>
                      </div>
                    );
                  })}

                </div>

              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="how-it-works"
          className="relative mx-auto max-w-[1500px] px-5 pb-28 pt-12 md:pl-28 md:pr-12"
        >
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-medium tracking-[0.35em] text-[#E0640A]">
              HOW IT WORKS
            </p>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              From Image to{" "}
              <span className="text-[#E0640A]">Insight.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#A6A19C] sm:text-base">
              A simple process that transforms visual information
              into meaningful detection results.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-white/[0.035] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#E0640A]/40 hover:bg-[#E0640A]/[0.045] hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#E0640A]/[0.07] blur-3xl transition-all duration-500 group-hover:bg-[#E0640A]/15" />

                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E0640A]/25 bg-[#E0640A]/10 text-[#E0640A] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={26} strokeWidth={1.6} />
                    </div>
                    <span className="text-3xl font-light text-white/15">
                      {step.number}
                    </span>
                  </div>

                  <p className="relative z-10 mt-8 text-[10px] tracking-[0.2em] text-[#E0640A]">
                    {step.detail}
                  </p>

                  <h3 className="relative z-10 mt-2 text-2xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="relative z-10 mt-3 max-w-sm text-sm leading-7 text-[#A6A19C]">
                    {step.description}
                  </p>

                  <div className="relative z-10 mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-xs text-white/40">
                      VISION.AI PROCESS
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-[#E0640A] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROJECT INTRODUCTION */}
        <section className="mx-auto max-w-[1500px] px-5 pb-28 md:pl-28 md:pr-12">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035] px-7 py-12 backdrop-blur-xl sm:px-12 md:flex md:items-center md:justify-between md:gap-12">
            <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#E0640A]/10 blur-[100px]" />

            <div className="relative z-10 max-w-2xl">
              <p className="text-xs tracking-[0.25em] text-[#E0640A]">
                THE PURPOSE
              </p>

              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                Making visual information
                <span className="text-[#E0640A]"> more accessible.</span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-[#A6A19C] sm:text-base">
                VISION.AI explores how computer vision and artificial
                intelligence can help people understand their
                surroundings through real-time object detection
                and spatial awareness.
              </p>
            </div>

            <div className="relative z-10 mt-9 flex shrink-0 items-center gap-4 md:mt-0">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E0640A]/25 bg-[#E0640A]/10 text-[#E0640A]">
                <ImageIcon size={27} />
              </div>

              <div>
                <p className="text-sm font-medium text-white">
                  Computer Vision
                </p>
                <p className="mt-1 text-xs text-[#8E8984]">
                  See. Detect. Understand.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/[0.08] px-5 py-8 md:pl-28 md:pr-12">
          <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-lg font-semibold tracking-tight">
              VISION<span className="text-[#E0640A]">.AI</span>
            </p>

            <p className="text-xs text-[#77716C]">
              AI-powered object detection and visual understanding.
            </p>

            <p className="text-xs text-[#77716C]">
              © 2026 VISION.AI
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
