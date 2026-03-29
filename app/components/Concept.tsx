"use client";

export default function Concept() {
  return (
    <section id="concept" className="relative py-32 md:py-40 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-40"
        style={{
          background: "linear-gradient(to bottom, rgba(10,10,10,1), transparent)",
        }}
      />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        {/* Section title */}
        <div className="reveal text-center mb-20">
          <p
            className="text-xs tracking-[0.5em] mb-4 opacity-40"
            style={{ fontFamily: "var(--font-shippori)", color: "#C7963E" }}
          >
            こだわり
          </p>
          <div className="amber-divider" />
        </div>

        {/* Story paragraphs */}
        <div className="space-y-20 md:space-y-28">
          <p
            className="reveal text-2xl md:text-3xl lg:text-4xl leading-loose tracking-wide"
            style={{ fontFamily: "var(--font-shippori)", color: "#F5F0E8" }}
          >
            秋田の酒、秋田の肴。
          </p>

          <p
            className="reveal reveal-delay-1 text-lg md:text-xl leading-loose tracking-wide opacity-80"
            style={{ fontFamily: "var(--font-shippori)", color: "#F5F0E8" }}
          >
            雪国が育てた米と水から生まれる地酒。
            <br />
            利き酒三種で、その奥深さに触れる。
            <br />
            一杯ごとに、秋田の風土が広がる。
          </p>

          {/* Decorative: sake cups and rice stalks */}
          <div className="reveal reveal-delay-2 flex justify-center">
            <svg
              width="220"
              height="60"
              viewBox="0 0 220 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="opacity-25"
            >
              {/* Rice stalks */}
              <path d="M30 50 Q40 30 50 10" stroke="#C7963E" strokeWidth="0.8" fill="none" />
              <path d="M35 50 Q45 32 52 15" stroke="#8B6A2B" strokeWidth="0.6" fill="none" />
              <path d="M170 50 Q180 30 190 10" stroke="#C7963E" strokeWidth="0.8" fill="none" />
              <path d="M175 50 Q185 32 192 15" stroke="#8B6A2B" strokeWidth="0.6" fill="none" />
              {/* Sake cup (ochoko) */}
              <path d="M90 35 Q95 45 110 45 Q125 45 130 35" stroke="#C7963E" strokeWidth="1" fill="none" />
              <line x1="90" y1="35" x2="130" y2="35" stroke="#C7963E" strokeWidth="0.8" />
              {/* Liquid surface */}
              <path d="M95 36 Q110 33 125 36" stroke="#E0B35A" strokeWidth="0.5" fill="none" opacity="0.6" />
              {/* Steam dots */}
              <circle cx="105" cy="28" r="1" fill="#C7963E" opacity="0.4" />
              <circle cx="110" cy="24" r="1.2" fill="#E0B35A" opacity="0.3" />
              <circle cx="115" cy="27" r="0.8" fill="#C7963E" opacity="0.35" />
            </svg>
          </div>

          <p
            className="reveal reveal-delay-1 text-lg md:text-xl leading-loose tracking-wide opacity-80"
            style={{ fontFamily: "var(--font-shippori)", color: "#F5F0E8" }}
          >
            きりたんぽ鍋の滋味深いだし。
            <br />
            だだみ刺しの、とろけるような食感。
            <br />
            秋田でしか出会えない味がここにある。
          </p>

          <p
            className="reveal reveal-delay-2 text-2xl md:text-3xl lg:text-4xl leading-loose tracking-wide text-center"
            style={{
              fontFamily: "var(--font-shippori)",
              color: "#F5F0E8",
            }}
          >
            <span
              style={{
                background:
                  "linear-gradient(transparent 60%, rgba(199,150,62,0.25) 60%)",
              }}
            >
              地酒と郷土の味が出会う場所。
            </span>
          </p>

          <p
            className="reveal reveal-delay-1 text-lg md:text-xl leading-loose tracking-wide opacity-80"
            style={{ fontFamily: "var(--font-shippori)", color: "#F5F0E8" }}
          >
            カウンターに腰を据えて、
            <br />
            店主おすすめの一杯を傾ける。
            <br />
            食べログ居酒屋EAST百名店にも選ばれた、
            <br />
            秋田の夜の定番がここに。
          </p>
        </div>

        {/* Bottom decorative */}
        <div className="reveal mt-28 flex justify-center">
          <div className="flex items-center gap-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-kohaku opacity-30" />
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-25">
              <circle cx="12" cy="12" r="3" fill="#C7963E" />
              <circle cx="12" cy="12" r="6" stroke="#C7963E" strokeWidth="0.5" opacity="0.5" />
            </svg>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-kohaku opacity-30" />
          </div>
        </div>
      </div>
    </section>
  );
}
