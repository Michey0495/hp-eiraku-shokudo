"use client";

export default function LanternParticles() {
  const particles = [
    { left: 10, delay: 0, duration: 10, size: 3.5, color: "rgba(199,150,62,0.2)", variant: false },
    { left: 25, delay: 3, duration: 12, size: 3, color: "rgba(139,106,43,0.18)", variant: true },
    { left: 40, delay: 5, duration: 9, size: 3, color: "rgba(199,150,62,0.15)", variant: false },
    { left: 55, delay: 1.5, duration: 11, size: 2.5, color: "rgba(224,179,90,0.15)", variant: true },
    { left: 70, delay: 4, duration: 13, size: 3.5, color: "rgba(139,106,43,0.18)", variant: false },
    { left: 85, delay: 6, duration: 10, size: 2.5, color: "rgba(199,150,62,0.15)", variant: true },
    { left: 17, delay: 7, duration: 11, size: 2, color: "rgba(179,58,43,0.1)", variant: false },
    { left: 62, delay: 2, duration: 9, size: 3, color: "rgba(199,150,62,0.18)", variant: true },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-[5]" aria-hidden="true">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            left: `${p.left}%`,
            bottom: "5%",
            animation: `${p.variant ? "float-lantern-drift" : "float-lantern"} ${p.duration}s ease-out ${p.delay}s infinite`,
            opacity: 0,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            filter: "blur(1px)",
          }}
        />
      ))}
    </div>
  );
}
