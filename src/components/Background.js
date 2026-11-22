
"use client";

import Plasma from "./backgrounds/Plasma";

export default function Background() {
  return (
    <div className="fixed inset-0 z-0 h-dvh w-screen overflow-hidden bg-[#0B0807]">
      {/* Main orange plasma effect */}
      <div className="absolute inset-0">
        <Plasma
          color="#E0640A"
          speed={0.45}
          direction="forward"
          scale={1.1}
          twist={1.15}
          wave={0.85}
          softness={0.72}
          shine={1.15}
          brightness={0.62}
          grain={0.025}
          quality={0.65}
          mouseInteractive
          intro
          fade={0.18}
          opacity={0.72}
          lightMode={false}
          dpr={1}
        />
      </div>

      {/* Subtle graphite shading */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0807]/25 via-transparent to-[#0B0807]/65" />

      {/* Subtle silver ambient highlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(189,189,186,0.045),transparent_65%)]" />
    </div>
  );
}
