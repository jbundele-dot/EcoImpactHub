export default function Anthropocene() {
  const timeline = [
    {
      year: "1950s",
      event: "Mass Plastic Production Begins",
      desc: "The post-war petrochemical boom launches synthetic plastic into everyday use. Global production: ~1.5 million tonnes/year.",
      icon: "🏭",
      color: "hsl(198 80% 35%)",
    },
    {
      year: "1970s",
      event: "First Ocean Plastic Detected",
      desc: "Scientists begin finding plastic debris in the world's oceans. The relationship between consumer culture and ocean health becomes undeniable.",
      icon: "🌊",
      color: "hsl(158 60% 38%)",
    },
    {
      year: "1980s–90s",
      event: "Recycling Myth Promoted",
      desc: "The plastics industry promotes recycling as a solution — while internally knowing it was economically unviable for most plastics.",
      icon: "♻️",
      color: "hsl(38 92% 50%)",
    },
    {
      year: "2000s",
      event: "'Microplastics' Term Coined",
      desc: "Marine biologist Richard Thompson coins the term 'microplastic' in 2004, drawing attention to invisible plastic fragments in the ocean.",
      icon: "🔬",
      color: "hsl(262 60% 50%)",
    },
    {
      year: "2015",
      event: "Freshwater Contamination Documented",
      desc: "Eerkes-Medrano et al. document how microplastics have permeated freshwater ecosystems — rivers, lakes, and drinking water sources.",
      icon: "💧",
      color: "hsl(198 70% 40%)",
    },
    {
      year: "2020s",
      event: "Found in Human Bodies",
      desc: "Microplastics detected in blood, lungs, liver, breast milk, and placenta. The environmental crisis has become a biological one.",
      icon: "🧬",
      color: "hsl(0 72% 51%)",
    },
  ];

  return (
    <section id="anthropocene" className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal text-center mb-16">
          <span className="source-badge mb-4 inline-block">The Anthropocene</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            A Human-Made{" "}
            <span className="gradient-text">Geological Epoch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            The Anthropocene is the proposed geological epoch defined by humanity's
            dominant impact on Earth's geology and ecosystems. Microplastic pollution
            is one of its most lasting signatures — plastic will exist in the geological
            record for millions of years.
          </p>
        </div>

        {/* Key concept callout */}
        <div className="section-reveal mb-12 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "🌍",
              title: "A New Geological Marker",
              desc: "Plastiglomerate — rock fused with plastic — has been found on beaches worldwide. It will form part of the geological record for future civilizations to discover.",
              color: "hsl(198 80% 35%)",
            },
            {
              icon: "⏳",
              title: "500+ Year Persistence",
              desc: "Most plastics take 400–500 years to break down. Plastic produced today will still exist long after every human alive now has died.",
              color: "hsl(38 92% 50%)",
            },
            {
              icon: "🔗",
              title: "Systemic Feedback Loops",
              desc: "Climate change accelerates plastic breakdown, which releases more microplastics, which damage ecosystems, reducing their capacity to absorb CO₂.",
              color: "hsl(0 72% 51%)",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="stat-card bg-white border border-border rounded-2xl p-6 shadow-sm"
            >
              <div
                className="text-4xl w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: `${card.color}12` }}
              >
                {card.icon}
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: card.color }}>
                {card.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="section-reveal">
          <h3 className="text-2xl font-bold mb-8 text-center">
            Plastic's Timeline in the Anthropocene
          </h3>
          <div className="relative">
            {/* Vertical line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 timeline-line opacity-30 transform -translate-x-px" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div
                  key={i}
                  className={`flex gap-6 items-start ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div
                      className="inline-block bg-white border border-border rounded-2xl p-5 shadow-sm stat-card max-w-sm"
                    >
                      <div
                        className="text-sm font-bold mb-1"
                        style={{ color: item.color }}
                      >
                        {item.year}
                      </div>
                      <h4 className="font-bold mb-2">{item.event}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex flex-shrink-0 w-12 justify-center">
                    <div
                      className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-lg shadow-md mt-4"
                      style={{ background: item.color }}
                    >
                      {item.icon}
                    </div>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Anthropocene connection quote */}
        <div className="section-reveal mt-12 ocean-gradient text-white rounded-3xl p-10 text-center">
          <div className="text-5xl mb-4">🌐</div>
          <blockquote className="text-xl font-semibold leading-relaxed mb-4 max-w-2xl mx-auto">
            "We are the first generation to feel the impact of climate change and plastic
            pollution, and the last generation that can do something about it."
          </blockquote>
          <p className="text-white/60 text-sm">Adapted from global environmental discourse</p>
          <div className="mt-6 p-4 bg-white/10 rounded-2xl text-sm text-white/80 max-w-xl mx-auto">
            Microplastics are not just a pollution problem — they are the physical embodiment
            of the Anthropocene: a human-made material that has permanently altered Earth's
            biological and geological systems.
          </div>
        </div>
      </div>
    </section>
  );
}
