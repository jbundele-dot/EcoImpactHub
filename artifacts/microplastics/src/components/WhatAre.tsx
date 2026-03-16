export default function WhatAre() {
  const types = [
    {
      name: "Primary Microplastics",
      icon: "🧴",
      color: "hsl(198 80% 35%)",
      bg: "hsl(198 80% 35% / 0.08)",
      border: "hsl(198 80% 35% / 0.2)",
      desc: "Manufactured small for use in cosmetics (microbeads), synthetic textile fibers, and industrial abrasives. They are designed to be tiny from the start.",
      examples: ["Microbeads in face wash", "Synthetic clothing fibers", "Plastic pellets (nurdles)"],
    },
    {
      name: "Secondary Microplastics",
      icon: "♻️",
      color: "hsl(158 60% 38%)",
      bg: "hsl(158 60% 38% / 0.08)",
      border: "hsl(158 60% 38% / 0.2)",
      desc: "Fragments that form when larger plastic products break down through UV radiation, wave action, wind abrasion, and physical weathering over time.",
      examples: ["Degraded plastic bags", "Broken-down bottles", "Tire rubber particles"],
    },
  ];

  const sizeComparisons = [
    { label: "Human hair", size: "70 µm", pct: 80 },
    { label: "Grain of sand", size: "500 µm", pct: 60 },
    { label: "Microplastic (max)", size: "5 mm", pct: 40 },
    { label: "Nanoplastic (max)", size: "1 µm", pct: 10 },
  ];

  return (
    <section id="what-are" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal text-center mb-16">
          <span className="source-badge mb-4 inline-block">Definition</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Are <span className="gradient-text">Microplastics?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Microplastics are plastic particles smaller than{" "}
            <strong>5 millimetres</strong> in diameter — often invisible to the
            naked eye. They come in two forms and have infiltrated every corner
            of our planet.
          </p>
        </div>

        {/* Definition visual */}
        <div className="section-reveal mb-16 bg-white border border-border rounded-3xl p-8 shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-3">The Size Problem</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Their tiny size is precisely what makes microplastics so
                dangerous. They are small enough to pass through biological
                barriers — including the gut lining, the blood-brain barrier,
                and the placenta.
              </p>
              <div className="space-y-3">
                {sizeComparisons.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-foreground">{item.label}</span>
                      <span className="text-muted-foreground">{item.size}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${item.pct}%`,
                          background: "linear-gradient(90deg, hsl(198 80% 35%), hsl(158 60% 40%))",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual representation */}
            <div className="flex-shrink-0 flex flex-col items-center gap-4">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-border opacity-40" />
                <div
                  className="absolute rounded-full"
                  style={{ width: 192, height: 192, background: "hsl(198 80% 35% / 0.06)" }}
                />
                <div
                  className="absolute rounded-full"
                  style={{ width: 120, height: 120, background: "hsl(198 80% 35% / 0.10)" }}
                />
                <div
                  className="absolute rounded-full animate-pulse-glow"
                  style={{ width: 60, height: 60, background: "hsl(198 80% 35% / 0.25)", border: "2px solid hsl(198 80% 35% / 0.4)" }}
                />
                <div
                  className="absolute rounded-full"
                  style={{ width: 8, height: 8, background: "hsl(198 80% 35%)", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
                />
                <div className="absolute bottom-2 text-xs text-muted-foreground font-medium">5 mm max</div>
              </div>
              <p className="text-xs text-center text-muted-foreground max-w-32">
                Circles represent relative scale of micro to nano plastics
              </p>
            </div>
          </div>
        </div>

        {/* Two types */}
        <div className="section-reveal grid md:grid-cols-2 gap-6">
          {types.map((type, i) => (
            <div
              key={i}
              className="stat-card rounded-3xl p-8 border"
              style={{ background: type.bg, borderColor: type.border }}
            >
              <div className="text-4xl mb-4">{type.icon}</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: type.color }}>
                {type.name}
              </h3>
              <p className="text-muted-foreground mb-5 leading-relaxed text-sm">{type.desc}</p>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Examples
                </div>
                <ul className="space-y-1">
                  {type.examples.map((ex, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: type.color }}
                      />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Key fact */}
        <div className="section-reveal mt-8 bg-gradient-to-r from-cyan-50 to-teal-50 border border-teal-200 rounded-2xl p-6 flex gap-4 items-start">
          <div className="text-3xl flex-shrink-0">🔬</div>
          <div>
            <div className="font-bold mb-1 text-teal-800">Did You Know?</div>
            <p className="text-sm text-teal-700 leading-relaxed">
              Microplastics have been detected in the remotest places on Earth — from the peak of
              Mount Everest to the deepest point in the Mariana Trench. No ecosystem on Earth
              remains untouched by plastic pollution.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
