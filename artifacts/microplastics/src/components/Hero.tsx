import { useEffect, useRef } from "react";

function FloatingParticle({
  size,
  top,
  left,
  delay,
  color,
  speed,
}: {
  size: number;
  top: string;
  left: string;
  delay: number;
  color: string;
  speed: "slow" | "normal" | "fast";
}) {
  const cls =
    speed === "slow"
      ? "animate-float-slow"
      : speed === "fast"
      ? "animate-float-fast"
      : "animate-float";
  return (
    <div
      className={`particle ${cls}`}
      style={{
        width: size,
        height: size,
        top,
        left,
        background: color,
        animationDelay: `${delay}s`,
        opacity: 0.18,
      }}
    />
  );
}

export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const particles = [
    { size: 80, top: "15%", left: "8%", delay: 0, color: "hsl(198 80% 60%)", speed: "slow" as const },
    { size: 40, top: "30%", left: "85%", delay: 1.5, color: "hsl(158 60% 55%)", speed: "normal" as const },
    { size: 120, top: "70%", left: "5%", delay: 2, color: "hsl(198 70% 45%)", speed: "fast" as const },
    { size: 55, top: "60%", left: "90%", delay: 0.5, color: "hsl(38 92% 60%)", speed: "slow" as const },
    { size: 30, top: "10%", left: "55%", delay: 3, color: "hsl(262 60% 65%)", speed: "normal" as const },
    { size: 65, top: "80%", left: "70%", delay: 1, color: "hsl(198 80% 60%)", speed: "slow" as const },
    { size: 25, top: "45%", left: "20%", delay: 2.5, color: "hsl(158 60% 55%)", speed: "fast" as const },
    { size: 90, top: "20%", left: "40%", delay: 0.8, color: "hsl(0 72% 60%)", speed: "normal" as const },
  ];

  return (
    <section
      id="top"
      className="hero-gradient relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-white"
    >
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-32 text-center">
        {/* Label */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-8 text-sm text-white/70">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse-glow" />
          An Unessay on Environmental Crisis &amp; the Anthropocene
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
          <span className="text-white">The Invisible</span>
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, hsl(198 80% 60%), hsl(158 60% 55%))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Plastic Crisis
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
          Every week, the average person unknowingly consumes a credit card's
          worth of plastic. Microplastics are now found in our blood, lungs,
          and even unborn children — and the Anthropocene is to blame.
        </p>

        <a
          href="#what-are"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all"
          style={{
            background: "linear-gradient(135deg, hsl(198 80% 40%), hsl(158 60% 40%))",
            boxShadow: "0 8px 32px hsl(198 80% 35% / 0.4)",
          }}
        >
          Explore the Crisis
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </a>

        {/* Stats bar */}
        <div
          ref={statsRef}
          className="section-reveal mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { num: "5 trillion", label: "Plastic pieces in our oceans" },
            { num: "5 g", label: "Microplastics consumed per week" },
            { num: "8 million", label: "Tonnes enter oceans yearly" },
            { num: "1950", label: "Year mass plastic production began" },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-white/8 backdrop-blur-sm border border-white/15 rounded-2xl p-4 text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">{s.num}</div>
              <div className="text-xs text-white/55 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L60 69.3C120 58.7 240 37.3 360 32C480 26.7 600 37.3 720 42.7C840 48 960 48 1080 42.7C1200 37.3 1320 26.7 1380 21.3L1440 16V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
            fill="hsl(210 20% 98%)"
          />
        </svg>
      </div>
    </section>
  );
}
