
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Topbar from "@/components/layout/Topbar";
import Background from "@/components/Background";
import {
  Clock3,
  ScanEye,
  Trash2,
  History,
  Image as ImageIcon,
  Camera,
  AlertCircle,
} from "lucide-react";

const HISTORY_KEY = "vision_ai_history";

export default function HistoryPage() {
  const [records, setRecords] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      setRecords(saved ? JSON.parse(saved) : []);
    } catch {
      setRecords([]);
    }

    setReady(true);
  }, []);

  function saveRecords(updatedRecords) {
    setRecords(updatedRecords);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedRecords));
  }

  function deleteRecord(id) {
    const updatedRecords = records.filter(
      (record) => record.id !== id
    );
    saveRecords(updatedRecords);
  }

  function clearHistory() {
    if (records.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear your detection history?"
    );

    if (confirmed) {
      saveRecords([]);
    }
  }

  return (
    <>
      <Background />

      <main className="relative z-10 min-h-screen overflow-hidden text-white">
        <Navbar />
        <Topbar />

        <section className="mx-auto w-full max-w-[1500px] px-4 pb-20 pt-28 md:pl-28 md:pr-12 md:pt-36">

          {/* Heading */}
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[10px] tracking-[0.3em] text-[#E0640A]">
                VISION.AI / ACTIVITY
              </p>

              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Detection <span className="text-[#E0640A]">History.</span>
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#A6A19C]">
                Review your previous object detection sessions and results.
              </p>
            </div>

            <button
              onClick={clearHistory}
              disabled={!ready || records.length === 0}
              className="flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/[0.07] px-4 py-2.5 text-xs text-red-300 transition hover:bg-red-500/15 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={14} />
              Clear History
            </button>
          </div>

          {/* Statistics */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <div className="hero-glass rounded-2xl p-5">
              <div className="hero-glass-content">
                <div className="flex items-center gap-3 text-[#E0640A]">
                  <History size={19} />
                  <span className="text-xs tracking-wider text-[#A6A19C]">
                    TOTAL SESSIONS
                  </span>
                </div>

                <p className="mt-3 text-3xl font-semibold">
                  {ready ? records.length : "--"}
                </p>
              </div>
            </div>

            <div className="hero-glass rounded-2xl p-5">
              <div className="hero-glass-content">
                <div className="flex items-center gap-3 text-[#E0640A]">
                  <ScanEye size={19} />
                  <span className="text-xs tracking-wider text-[#A6A19C]">
                    OBJECTS DETECTED
                  </span>
                </div>

                <p className="mt-3 text-3xl font-semibold">
                  {ready
                    ? records.reduce(
                        (total, record) =>
                          total + (record.totalObjects || 0),
                        0
                      )
                    : "--"}
                </p>
              </div>
            </div>
          </div>

          {/* History records */}
          <div className="hero-glass rounded-[26px] p-5 sm:p-7">
            <div className="hero-glass-content">
              <div className="mb-6 flex items-center gap-3">
                <Clock3 className="text-[#E0640A]" size={19} />
                <h2 className="text-sm font-semibold">
                  Recent Detection Sessions
                </h2>
              </div>

              {!ready ? (
                <p className="py-10 text-center text-sm text-[#8E8984]">
                  Loading history...
                </p>
              ) : records.length === 0 ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E0640A]/25 bg-[#E0640A]/10 text-[#E0640A]">
                    <History size={30} />
                  </div>

                  <h3 className="text-lg font-medium">
                    No detection history yet
                  </h3>

                  <p className="mt-2 max-w-sm text-xs leading-6 text-[#8E8984]">
                    Your completed image and camera detection sessions
                    will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {records.map((record) => (
                    <div
                      key={record.id}
                      className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E0640A]/20 bg-[#E0640A]/10 text-[#E0640A]">
                          {record.source === "camera" ? (
                            <Camera size={19} />
                          ) : (
                            <ImageIcon size={19} />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-medium">
                            {record.fileName ||
                              (record.source === "camera"
                                ? "Live Camera Session"
                                : "Image Detection")}
                          </h3>

                          <p className="mt-1 text-[11px] text-[#8E8984]">
                            {record.createdAt
                              ? new Date(record.createdAt).toLocaleString()
                              : "Date unavailable"}
                          </p>

                          <div className="mt-2 flex flex-wrap gap-2">
                            {(record.objects || []).map(
                              (object, index) => (
                                <span
                                  key={`${object}-${index}`}
                                  className="rounded-full border border-[#E0640A]/20 bg-[#E0640A]/[0.07] px-2.5 py-1 text-[10px] capitalize text-[#E6A078]"
                                >
                                  {object}
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                        <div>
                          <p className="text-[10px] tracking-wider text-[#8E8984]">
                            OBJECTS
                          </p>
                          <p className="mt-1 text-xl font-semibold">
                            {record.totalObjects || 0}
                          </p>
                        </div>

                        <button
                          onClick={() => deleteRecord(record.id)}
                          aria-label="Delete detection record"
                          className="rounded-xl border border-white/10 p-2.5 text-[#A6A19C] transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-300"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2 text-[10px] leading-5 text-[#77716C]">
            <AlertCircle size={14} className="mt-0.5 shrink-0" />
            History is currently stored locally in this browser.
          </div>
        </section>
      </main>
    </>
  );
}
