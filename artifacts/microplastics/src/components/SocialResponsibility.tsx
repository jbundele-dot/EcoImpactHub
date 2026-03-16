import Cite from "./Cite";

export default function SocialResponsibility() {
  const scales = [
    {
      level: "Individual",
      icon: "🧍",
      color: "hsl(198 80% 35%)",
      bg: "hsl(198 80% 35% / 0.08)",
      actions: [
        "Choose natural fibers (cotton, wool, linen) over synthetics",
        "Reduce single-use plastic consumption",
        "Use a microplastic-catching laundry bag (e.g. Guppyfriend)",
        "Filter tap water — or drink filtered water",
        "Support brands with sustainable packaging",
      ],
    },
    {
      level: "Community",
      icon: "🏘️",
      color: "hsl(158 60% 38%)",
      bg: "hsl(158 60% 38% / 0.08)",
      actions: [
        "Organize beach and river cleanup events",
        "Advocate for microplastic filtration at local water treatment plants",
        "Push for plastic bans in your municipality",
        "Support local zero-waste initiatives",
        "Educate others — awareness is the first step",
      ],
    },
    {
      level: "Corporate",
      icon: "🏢",
      color: "hsl(38 92% 50%)",
      bg: "hsl(38 92% 50% / 0.08)",
      actions: [
        "Eliminate unnecessary plastic packaging",
        "Invest in genuinely circular materials — not greenwashing",
        "Fund microplastic filtration in manufacturing wastewater",
        "Be transparent about product plastic content",
        "Support extended producer responsibility schemes",
      ],
    },
    {
      level: "Policy",
      icon: "⚖️",
      color: "hsl(262 60% 50%)",
      bg: "hsl(262 60% 50% / 0.08)",
      actions: [
        "Global plastics treaty with legally binding reduction targets",
        "Mandatory microplastic filtration standards for wastewater",
        "Extended producer responsibility legislation",
        "Bans on microbeads in personal care products",
        "Funding for microplastic environmental remediation research",
      ],
    },
  ];

  return (
    <section id="responsibility" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal text-center mb-16">
          <span className="source-badge mb-4 inline-block">Social Responsibility</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Who Is{" "}
            <span className="gradient-text">Responsible?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            The microplastics crisis is a product of how our society produces and disposes of
            plastic. Solving it requires action at every level — individual, community, corporate,
            and governmental.
          </p>
        </div>

        <div className="section-reveal grid md:grid-cols-2 gap-5 mb-12">
          {scales.map((scale, i) => (
            <div key={i} className="stat-card rounded-3xl p-7 border" style={{ background: scale.bg, borderColor: `${scale.color}25` }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: `${scale.color}15` }}>
                  {scale.icon}
                </div>
                <h3 className="text-xl font-bold" style={{ color: scale.color }}>{scale.level} Level</h3>
              </div>
              <ul className="space-y-2">
                {scale.actions.map((action, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-foreground">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: scale.color }} />
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Greenwashing warning */}
        <div className="section-reveal warning-gradient border border-orange-200 rounded-3xl p-8 mb-8">
          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">⚠️</div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-orange-900">Beware of Greenwashing</h3>
              <p className="text-sm text-orange-800 mb-4 leading-relaxed">
                Corporate voluntary initiatives have consistently fallen short of what science requires.
                Research reveals a pattern of industry self-regulation designed to protect profits, not the planet.
              </p>
              <ul className="space-y-2 text-sm text-orange-800">
                <li className="flex items-start gap-2">
                  <span className="font-bold flex-shrink-0">→</span>
                  <span>
                    Industry-led voluntary initiatives consistently fail to close the gap between
                    pledged commitments and actual plastic waste reduced — a structural pattern
                    documented across recycling and diversion programs.<Cite ids={[19]} />
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold flex-shrink-0">→</span>
                  <span>
                    'Circular economy' narratives promoted by petrochemical companies consistently omit
                    production <em>reduction</em> — the most effective intervention — focusing instead on
                    recycling schemes that capture a fraction of actual waste.<Cite ids={[19]} />
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold flex-shrink-0">→</span>
                  <span>
                    Mah (2021) argues that corporate sustainability frameworks are designed to
                    future-proof capitalism, not the planet — preserving the conditions for continued
                    plastic overproduction under the guise of green innovation.<Cite ids={[19]} />
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="section-reveal bg-gradient-to-br from-teal-600 to-cyan-600 text-white rounded-3xl p-10">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Start Today</h3>
            <p className="text-white/80 text-sm mb-8 leading-relaxed">
              Environmental responsibility isn't just for governments and corporations. Every consumer
              choice sends a market signal. Collective action starts with individual awareness.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { step: "1", action: "Switch to natural fiber clothing" },
                { step: "2", action: "Reduce single-use plastics" },
                { step: "3", action: "Talk about it with others" },
                { step: "4", action: "Vote for plastic regulation" },
              ].map((s, i) => (
                <div key={i} className="bg-white/15 rounded-2xl p-4 text-center">
                  <div className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center font-bold text-sm mx-auto mb-2">
                    {s.step}
                  </div>
                  <div className="text-xs leading-tight text-white/90">{s.action}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
