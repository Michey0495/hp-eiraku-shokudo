"use client";

export default function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-sumi"
      style={{
        animation: "loading-fade-out 0.6s ease 2.0s forwards",
      }}
    >
      <div className="relative flex items-center justify-center">
        <div
          className="absolute w-64 h-64 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(199,150,62,0.3) 0%, rgba(224,179,90,0.1) 50%, transparent 70%)",
            animation: "lantern-pulse 2s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-40 h-40 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(199,150,62,0.5) 0%, rgba(139,106,43,0.2) 60%, transparent 80%)",
            animation: "lantern-glow 1.8s ease-out forwards",
          }}
        />
        <div
          className="absolute w-16 h-16 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(224,179,90,0.9) 0%, rgba(199,150,62,0.4) 50%, transparent 80%)",
            animation: "lantern-pulse 1.5s ease-in-out infinite 0.3s",
          }}
        />
        <span
          className="relative z-10 text-3xl md:text-4xl font-bold tracking-widest"
          style={{
            fontFamily: "var(--font-shippori)",
            color: "#F5F0E8",
            animation: "text-reveal 1.6s ease-out 0.6s both",
            textShadow: "0 0 40px rgba(199,150,62,0.6), 0 0 80px rgba(224,179,90,0.3)",
          }}
        >
          永楽食堂
        </span>
      </div>

      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            background: i % 2 === 0 ? "#C7963E" : "#E0B35A",
            left: `${22 + ((i * 37 + 13) % 56)}%`,
            bottom: `${12 + ((i * 23 + 7) % 28)}%`,
            animation: `float-lantern ${5 + (i % 3)}s ease-out ${(i * 0.8) % 3}s infinite`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}
