export default function HealthImpacts() {
  const bodyImpacts = [
    {
      organ: "Lungs",
      icon: "🫁",
      color: "hsl(0 72% 51%)",
      impact: "Inhaled airborne microplastics cause inflammation, reduced lung capacity, and may increase risk of respiratory diseases.",
      finding: "Detected in 87% of all human lung tissue samples studied.",
    },
    {
      organ: "Blood",
      icon: "🩸",
      color: "hsl(0 60% 45%)",
      impact: "Microplastics in bloodstream can trigger immune responses, interfere with red blood cell function, and transport toxic chemical additives.",
      finding: "Found in 77% of blood samples in 2022 Dutch study.",
    },
    {
      organ: "Gut & Liver",
      icon: "🫀",
      color: "hsl(38 92% 50%)",
      impact: "Accumulation in gut causes oxidative stress and inflammation. Liver processes chemical additives leached from plastics, causing organ stress.",
      finding: "Microplastics detected in human stool samples globally.",
    },
    {
      organ: "Brain",
      icon: "🧠",
      color: "hsl(262 60% 50%)",
      impact: "Nanoplastics can cross the blood-brain barrier. Animal studies show neurological effects including memory impairment and behavioral changes.",
      finding: "Nanoplastics cross blood-brain barrier in fish models.",
    },
    {
      organ: "Reproductive System",
      icon: "🧬",
      color: "hsl(158 60% 38%)",
      impact: "Chemicals like phthalates and BPA leaching from plastics act as endocrine disruptors, interfering with hormones and fertility.",
      finding: "Linked to reduced sperm count and hormonal disruption.",
    },
    {
      organ: "Placenta & Fetus",
      icon: "👶",
      color: "hsl(198 80% 35%)",
      impact: "Microplastics detected in human placentas — meaning unborn children are exposed before birth, with unknown long-term consequences.",
      finding: "Found in all 6 human placenta samples tested in 2020.",
    },
  ];

  const chemicals = [
    { name: "BPA (Bisphenol A)", effect: "Endocrine disruptor", risk: "High" },
    { name: "Phthalates", effect: "Hormonal disruption", risk: "High" },
    { name: "Flame retardants", effect: "Neurotoxic", risk: "High" },
    { name: "UV stabilizers", effect: "Carcinogenic potential", risk: "Medium" },
    { name: "Heavy metals", effect: "Organ damage", risk: "High" },
  ];

  return (
    <section id="health-impacts" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal text-center mb-6">
          <span className="source-badge mb-4 inline-block">Human Health</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The Impact on{" "}
            <span className="gradient-text">Our Bodies</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            We ingest microplastics through food, water, and air. Research published
            in{" "}
            <em>Nanomaterials</em> (2021) identifies multiple routes of exposure
            and their systemic health consequences.
          </p>
          <div className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <span className="source-badge">Source</span>
            Campanale et al. (2020) — MDPI Nanomaterials
          </div>
        </div>

        {/* Stat callout */}
        <div className="section-reveal mb-12 grid grid-cols-3 gap-4 text-center">
          {[
            { num: "~5g", label: "Microplastics consumed weekly per person", sub: "≈ one credit card" },
            { num: "250g", label: "Plastic ingested per year on average", sub: "per person" },
            { num: ">300", label: "Chemicals found in common plastics", sub: "many are toxic" },
          ].map((s, i) => (
            <div key={i} className="stat-card bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 rounded-2xl p-6">
              <div className="text-3xl font-bold text-red-600 mb-1">{s.num}</div>
              <div className="text-xs font-semibold text-red-800 mb-0.5">{s.label}</div>
              <div className="text-xs text-red-400">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Body diagram grid */}
        <div className="section-reveal grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {bodyImpacts.map((item, i) => (
            <div
              key={i}
              className="stat-card bg-white border border-border rounded-2xl p-6 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: `${item.color}10` }}
                >
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg" style={{ color: item.color }}>
                  {item.organ}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">{item.impact}</p>
              <div
                className="text-xs font-medium p-2 rounded-lg leading-tight"
                style={{ background: `${item.color}08`, color: item.color }}
              >
                📌 {item.finding}
              </div>
            </div>
          ))}
        </div>

        {/* Chemical additives table */}
        <div className="section-reveal bg-gradient-to-br from-slate-50 to-gray-50 border border-border rounded-3xl p-8">
          <h3 className="text-xl font-bold mb-2">Toxic Chemical Additives in Plastics</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Plastics contain hundreds of chemical additives that leach out over time. 
            Many are known or suspected toxic compounds.
          </p>
          <div className="space-y-3">
            {chemicals.map((chem, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-white rounded-xl px-5 py-3 border border-border"
              >
                <div>
                  <div className="font-semibold text-sm">{chem.name}</div>
                  <div className="text-xs text-muted-foreground">{chem.effect}</div>
                </div>
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full"
                  style={{
                    background: chem.risk === "High" ? "hsl(0 72% 51% / 0.1)" : "hsl(38 92% 50% / 0.1)",
                    color: chem.risk === "High" ? "hsl(0 72% 45%)" : "hsl(38 70% 40%)",
                  }}
                >
                  {chem.risk} Risk
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
