export default function HowTheyEnter() {
  const pathways = [
    {
      icon: "👕",
      color: "hsl(198 80% 35%)",
      title: "Synthetic Textiles",
      desc: "Every time you wash a polyester garment, it sheds up to 700,000 microfibers. These pass through wastewater treatment and enter rivers and oceans.",
      stat: "700,000 fibers/wash",
    },
    {
      icon: "🚗",
      color: "hsl(38 92% 50%)",
      title: "Tire Wear",
      desc: "As car tires wear down on roads, rubber particles are released into the environment. Rain washes them into storm drains, rivers, and eventually the ocean.",
      stat: "#1 source globally",
    },
    {
      icon: "🍬",
      color: "hsl(262 60% 50%)",
      title: "Plastic Packaging",
      desc: "Single-use plastics fragment under UV radiation and mechanical weathering, becoming smaller and smaller particles that spread through air and water.",
      stat: "8M tonnes/year",
    },
    {
      icon: "🎣",
      color: "hsl(158 60% 38%)",
      title: "Fishing Gear",
      desc: "Lost or discarded fishing nets, lines, and traps (known as 'ghost gear') make up a significant portion of ocean plastic and break down into microplastics.",
      stat: "640,000 tonnes/year",
    },
    {
      icon: "🌊",
      color: "hsl(198 60% 45%)",
      title: "Wastewater Discharge",
      desc: "Microplastics from personal care products, textiles, and plastic degradation pass through sewage systems — many treatment plants can't filter them all.",
      stat: "Up to 95% escapes",
    },
    {
      icon: "💨",
      color: "hsl(0 60% 48%)",
      title: "Air Transport",
      desc: "Wind can carry microplastic particles thousands of kilometres. They have been found in rainfall on remote mountain peaks, far from any pollution source.",
      stat: "Found at Everest peak",
    },
  ];

  const freshwaterSource = "Eerkes-Medrano et al. (2015) — Springer Nature";

  return (
    <section id="how-they-enter" className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal text-center mb-16">
          <span className="source-badge mb-4 inline-block">Pathways</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How Do They{" "}
            <span className="gradient-text">Enter Our World?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Microplastics reach our environment through many everyday activities
            — from doing laundry to driving a car. Research from freshwater
            ecosystems shows how they accumulate at every level of the food web.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <span className="source-badge">Source</span>
            {freshwaterSource}
          </div>
        </div>

        <div className="section-reveal grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {pathways.map((p, i) => (
            <div
              key={i}
              className="pathway-card bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
              style={{ borderLeftColor: p.color }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="text-2xl w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${p.color}15` }}
                >
                  {p.icon}
                </div>
                <div>
                  <h3 className="font-bold mb-1" style={{ color: p.color }}>
                    {p.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2">{p.desc}</p>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ background: `${p.color}15`, color: p.color }}
                  >
                    {p.stat}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Flow diagram: environment journey */}
        <div className="section-reveal bg-white border border-border rounded-3xl p-8 shadow-sm">
          <h3 className="text-xl font-bold mb-6 text-center">The Journey of a Microplastic</h3>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {[
              { label: "Source", desc: "Manufacturing, consumer use", icon: "🏭", color: "hsl(0 60% 48%)" },
              { label: "Release", desc: "Washing, weathering, disposal", icon: "💧", color: "hsl(38 92% 50%)" },
              { label: "Transport", desc: "Rivers, wind, ocean currents", icon: "🌊", color: "hsl(198 80% 35%)" },
              { label: "Accumulation", desc: "Sediment, food chain, organisms", icon: "🐟", color: "hsl(158 60% 38%)" },
              { label: "Human Exposure", desc: "Food, water, air we breathe", icon: "🫁", color: "hsl(262 60% 50%)" },
            ].map((step, i, arr) => (
              <div key={i} className="flex items-center gap-3">
                <div className="text-center">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-2"
                    style={{ background: `${step.color}15` }}
                  >
                    {step.icon}
                  </div>
                  <div className="text-xs font-bold" style={{ color: step.color }}>{step.label}</div>
                  <div className="text-xs text-muted-foreground max-w-20 leading-tight mt-0.5">
                    {step.desc}
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden md:flex items-center text-muted-foreground opacity-40">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-cyan-50 border border-cyan-200 text-sm text-cyan-800">
            <strong>Freshwater ecosystems are critical transmission routes.</strong> Research by
            Eerkes-Medrano et al. (2015) documents how microplastics accumulate in freshwater
            systems, moving from surface water into sediments and organisms, and ultimately
            reaching human drinking water supplies.
          </div>
        </div>
      </div>
    </section>
  );
}
