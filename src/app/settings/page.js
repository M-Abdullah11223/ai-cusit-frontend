
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Topbar from "@/components/layout/Topbar";
import Background from "@/components/Background";
import {
  Settings2,
  ScanEye,
  Camera,
  Save,
  RotateCcw,
  SlidersHorizontal,
  HardDrive,
  CheckCircle2,
} from "lucide-react";

const SETTINGS_KEY = "vision_ai_settings";

const DEFAULT_SETTINGS = {
  confidence: 25,
  camera: "environment",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);

        setSettings({
          confidence:
            Number.isFinite(parsed.confidence)
              ? Math.min(90, Math.max(25, parsed.confidence))
              : DEFAULT_SETTINGS.confidence,
          camera:
            parsed.camera === "user" ? "user" : "environment",
        });
      }
    } catch {
      setSettings(DEFAULT_SETTINGS);
    }

    setReady(true);
  }, []);

  function updateSetting(key, value) {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
  }

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    setSaved(true);
  }

  function resetSettings() {
    setSettings(DEFAULT_SETTINGS);
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify(DEFAULT_SETTINGS)
    );
    setSaved(true);
  }

  return (
    <>
      <Background />

      <main className="relative z-10 min-h-screen overflow-hidden text-white">
        <Navbar />
        <Topbar />

        <section className="mx-auto w-full max-w-[1500px] px-4 pb-20 pt-28 md:pl-28 md:pr-12 md:pt-36">

          {/* Heading */}
          <div className="mb-8">
            <p className="mb-3 text-[10px] tracking-[0.3em] text-[#E0640A]">
              VISION.AI / CONFIGURATION
            </p>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Application <span className="text-[#E0640A]">Settings.</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#A6A19C]">
              Customize your object detection preferences and camera
              configuration.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_300px]">

            {/* Settings panel */}
            <div className="hero-glass rounded-[26px] p-5 sm:p-7">
              <div className="hero-glass-content">

                <div className="mb-7 flex items-center gap-3">
                  <Settings2 size={20} className="text-[#E0640A]" />
                  <h2 className="text-sm font-semibold">
                    Detection Preferences
                  </h2>
                </div>

                {!ready ? (
                  <p className="py-8 text-center text-sm text-[#8E8984]">
                    Loading settings...
                  </p>
                ) : (
                  <div className="space-y-8">

                    {/* Confidence */}
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E0640A]/10 text-[#E0640A]">
                            <ScanEye size={19} />
                          </div>

                          <div>
                            <h3 className="text-sm font-medium">
                              Detection Confidence
                            </h3>
                            <p className="mt-1 text-[11px] text-[#8E8984]">
                              Minimum confidence required for a detection
                            </p>
                          </div>
                        </div>

                        <span className="text-lg font-semibold text-[#E98236]">
                          {settings.confidence}%
                        </span>
                      </div>

                      <input
                        type="range"
                        min="25"
                        max="90"
                        step="5"
                        value={settings.confidence}
                        onChange={(event) =>
                          updateSetting(
                            "confidence",
                            Number(event.target.value)
                          )
                        }
                        className="w-full cursor-pointer accent-[#E0640A]"
                      />

                      <div className="mt-2 flex justify-between text-[10px] text-[#77716C]">
                        <span>25% · More detections</span>
                        <span>90% · Stricter detections</span>
                      </div>
                    </div>

                    <div className="border-t border-white/10" />

                    {/* Camera preference */}
                    <div>
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E0640A]/10 text-[#E0640A]">
                          <Camera size={19} />
                        </div>

                        <div>
                          <h3 className="text-sm font-medium">
                            Preferred Camera
                          </h3>
                          <p className="mt-1 text-[11px] text-[#8E8984]">
                            Choose which camera to use on supported devices
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <button
                          onClick={() =>
                            updateSetting("camera", "environment")
                          }
                          className={`rounded-xl border p-4 text-left transition ${
                            settings.camera === "environment"
                              ? "border-[#E0640A]/50 bg-[#E0640A]/10"
                              : "border-white/10 bg-white/[0.025] hover:border-white/20"
                          }`}
                        >
                          <p className="text-sm font-medium">
                            Rear Camera
                          </p>
                          <p className="mt-1 text-[11px] text-[#8E8984]">
                            Back-facing camera
                          </p>
                        </button>

                        <button
                          onClick={() =>
                            updateSetting("camera", "user")
                          }
                          className={`rounded-xl border p-4 text-left transition ${
                            settings.camera === "user"
                              ? "border-[#E0640A]/50 bg-[#E0640A]/10"
                              : "border-white/10 bg-white/[0.025] hover:border-white/20"
                          }`}
                        >
                          <p className="text-sm font-medium">
                            Front Camera
                          </p>
                          <p className="mt-1 text-[11px] text-[#8E8984]">
                            Selfie-facing camera
                          </p>
                        </button>
                      </div>
                    </div>

                    <div className="border-t border-white/10" />

                    {/* Save controls */}
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={saveSettings}
                        className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F18A32] to-[#E0640A] px-6 py-3 text-sm font-semibold text-[#170D08] shadow-[0_8px_30px_rgba(224,100,10,0.2)] transition hover:-translate-y-0.5"
                      >
                        <Save size={16} />
                        Save Settings
                      </button>

                      <button
                        onClick={resetSettings}
                        className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-[#BDBDBA] transition hover:border-[#E0640A]/40 hover:text-white"
                      >
                        <RotateCcw size={15} />
                        Restore Defaults
                      </button>
                    </div>

                    {saved && (
                      <div className="flex items-center gap-2 text-xs text-emerald-400">
                        <CheckCircle2 size={15} />
                        Settings saved successfully.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Information panel */}
            <div className="hero-glass h-fit rounded-[26px] p-5 sm:p-6">
              <div className="hero-glass-content">

                <div className="flex items-center gap-2">
                  <SlidersHorizontal
                    size={18}
                    className="text-[#E0640A]"
                  />
                  <h2 className="text-sm font-semibold">
                    Configuration Info
                  </h2>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                    <p className="text-[10px] tracking-widest text-[#8E8984]">
                      STORAGE
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <HardDrive size={16} className="text-[#E0640A]" />
                      <span className="text-sm font-medium">
                        Browser Local Storage
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                    <p className="text-[10px] tracking-widest text-[#8E8984]">
                      DETECTION ENGINE
                    </p>

                    <p className="mt-2 text-sm font-medium">
                      YOLO26n
                    </p>
                    <p className="mt-1 text-[11px] text-[#8E8984]">
                      FastAPI-powered object detection
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E0640A]/20 bg-[#E0640A]/[0.06] p-4">
                    <p className="text-xs leading-6 text-[#C4A18C]">
                      Your preferences are saved in this browser.
                      They do not currently synchronize between
                      different devices.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>
    </>
  );
}
