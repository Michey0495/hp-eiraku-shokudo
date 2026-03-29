"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background photo */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1553621042-f6e147245754?w=1920&h=1080&fit=crop&q=80"
          alt="イメージ写真"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/[0.65]" />
      </div>

      {/* Background glow layers */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center 60%, rgba(199,150,62,0.08) 0%, rgba(10,10,10,1) 60%)",
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(199,150,62,0.12) 0%, rgba(139,106,43,0.04) 40%, transparent 65%)",
            animation: "hero-glow-breathe 7s ease-in-out infinite",
          }}
        />
        <div
          className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(179,58,43,0.1) 0%, transparent 60%)",
            animation: "hero-glow-breathe 5s ease-in-out infinite 1.5s",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Vertical accent text */}
        <div
          className="vertical-text absolute -left-4 md:left-8 top-1/2 -translate-y-1/2 text-xs md:text-sm tracking-[0.3em] opacity-25"
          style={{ fontFamily: "var(--font-shippori)", color: "#F5F0E8" }}
        >
          秋田の地酒と郷土の味
        </div>

        {/* Main title */}
        <div
          style={{
            animation: "hero-text-emerge 1.2s ease-out 0.3s both",
          }}
        >
          <p
            className="text-sm md:text-base tracking-[0.4em] mb-6 opacity-50"
            style={{ fontFamily: "var(--font-shippori)", color: "#C7963E" }}
          >
            秋田・居酒屋食堂
          </p>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4"
            style={{
              fontFamily: "var(--font-shippori)",
              color: "#F5F0E8",
              textShadow:
                "0 0 60px rgba(199,150,62,0.3), 0 0 120px rgba(179,58,43,0.12)",
              letterSpacing: "0.15em",
            }}
          >
            永楽食堂
          </h1>
          <p
            className="text-xs md:text-sm tracking-[0.6em] opacity-35"
            style={{ fontFamily: "var(--font-shippori)", color: "#C7963E" }}
          >
            EIRAKU SHOKUDO
          </p>
        </div>

        {/* Tagline */}
        <div
          className="mt-16 md:mt-20"
          style={{
            animation: "hero-text-emerge 1.2s ease-out 0.8s both",
          }}
        >
          <p
            className="text-base md:text-lg tracking-[0.2em] leading-relaxed opacity-65"
            style={{ fontFamily: "var(--font-shippori)", color: "#F5F0E8" }}
          >
            秋田の夜を、一杯から。
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-35"
          style={{ animation: "hero-text-emerge 1s ease-out 1.5s both" }}
        >
          <span
            className="text-[10px] tracking-[0.4em]"
            style={{ fontFamily: "var(--font-shippori)", color: "#C7963E" }}
          >
            SCROLL
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-kohaku to-transparent" />
        </div>
      </div>
    </section>
  );
}
