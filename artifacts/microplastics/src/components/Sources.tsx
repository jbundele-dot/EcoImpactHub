export default function Sources() {
  const primarySources = [
    {
      id: 1,
      citation:
        "Eerkes-Medrano, D., Thompson, R. C., & Aldridge, D. C. (2015). Microplastics in freshwater systems: a review of the emerging threats, identification of knowledge gaps and prioritisation of research needs. Water Research, 75, 63–82.",
      shortTitle: "Microplastics in freshwater ecosystems",
      journal: "Water Research / Springer Nature",
      year: 2015,
      url: "https://link.springer.com/article/10.1186/s12302-014-0012-7",
      keyFindings: [
        "Microplastics documented throughout freshwater systems globally",
        "Ingestion by freshwater invertebrates shown to reduce feeding and reproduction",
        "Highlights pathways from freshwater to human drinking water",
        "Identifies critical knowledge gaps requiring further research",
      ],
      relevance:
        "Establishes how microplastics enter and travel through freshwater ecosystems — a critical transmission route to human exposure. Directly addresses the question of how microplastics enter our environment.",
    },
    {
      id: 2,
      citation:
        "Campanale, C., Massarelli, C., Savino, I., Locaputo, V., & Uricchio, V. F. (2020). A Detailed Review of Microplastics and Nanoplastics Effects on Human Health. Nanomaterials, 11(2), 496.",
      shortTitle: "Impact of Microplastics and Nanoplastics on Human Health",
      journal: "MDPI Nanomaterials",
      year: 2020,
      url: "https://www.mdpi.com/2079-4991/11/2/496",
      keyFindings: [
        "Documents multiple exposure pathways: ingestion, inhalation, and dermal contact",
        "Reviews evidence of microplastics in human blood, lungs, placenta, and stool",
        "Identifies toxic chemical additives (BPA, phthalates) as secondary hazards",
        "Links nanoplastic exposure to inflammation, oxidative stress, and organ damage",
      ],
      relevance:
        "Central to the health impacts section — provides the scientific basis for understanding how microplastics in our bodies cause harm, and the biological mechanisms involved.",
    },
  ];

  const additionalRefs = [
    {
      category: "Ocean & Production Statistics",
      color: "hsl(198 80% 35%)",
      icon: "🌊",
      refs: [
        {
          stat: '"5 trillion plastic pieces in our oceans"',
          citation:
            "Eriksen, M., et al. (2014). Plastic Pollution in the World's Oceans: More than 5 Trillion Plastic Pieces Weighing over 250,000 Tons Afloat at Sea. PLOS ONE, 9(12), e111913.",
          url: "https://doi.org/10.1371/journal.pone.0111913",
        },
        {
          stat: '"8 million tonnes of plastic enter oceans yearly"',
          citation:
            "Jambeck, J. R., et al. (2015). Plastic waste inputs from land into the ocean. Science, 347(6223), 768–771.",
          url: "https://doi.org/10.1126/science.1260352",
        },
        {
          stat: '"1950 — year mass plastic production began"',
          citation:
            "Geyer, R., Jambeck, J. R., & Law, K. L. (2017). Production, use, and fate of all plastics ever made. Science Advances, 3(7), e1700782.",
          url: "https://doi.org/10.1126/sciadv.1700782",
        },
      ],
    },
    {
      category: "Sources & Pathways",
      color: "hsl(38 92% 50%)",
      icon: "🔁",
      refs: [
        {
          stat: '"700,000 microfibers released per wash of synthetic clothing"',
          citation:
            "Napper, I. E., & Thompson, R. C. (2016). Release of synthetic microplastic plastic fibres from domestic washing machines: Effects of fabric type and washing conditions. Marine Pollution Bulletin, 112(1–2), 39–45.",
          url: "https://doi.org/10.1016/j.marpolbul.2016.09.025",
        },
        {
          stat: '"Tire wear: #1 source of microplastics globally"',
          citation:
            "IUCN. (2017). Marine Plastic Pollution. Issues Brief. International Union for Conservation of Nature.",
          url: "https://www.iucn.org/resources/issues-brief/marine-plastic-pollution",
        },
        {
          stat: '"640,000 tonnes of fishing gear (ghost gear) lost per year"',
          citation:
            "FAO. (2016). Ghost Gear: The Abandoned, Lost or Otherwise Discarded Fishing Gear. Food and Agriculture Organization of the United Nations.",
          url: "https://www.fao.org/documents/card/en/c/I6667E",
        },
        {
          stat: '"Microplastics found at the peak of Mount Everest"',
          citation:
            "Napper, I. E., et al. (2020). Reaching New Heights in Plastic Pollution—Preliminary Findings of Microplastics on Mount Everest. One Earth, 3(5), 621–630.",
          url: "https://doi.org/10.1016/j.oneear.2020.10.020",
        },
      ],
    },
    {
      category: "Human Health Findings",
      color: "hsl(0 72% 51%)",
      icon: "🧬",
      refs: [
        {
          stat: '"5g microplastics consumed per week — equivalent to a credit card"',
          citation:
            "Dalberg / WWF. (2019). No Plastic in Nature: Assessing Plastic Ingestion from Nature to People. WWF International.",
          url: "https://wwf.panda.org/discover/our_focus/oceans_practice/no_plastic_in_nature/",
        },
        {
          stat: '"Microplastics detected in 87% of human lung tissue samples"',
          citation:
            "Jenner, L. C., et al. (2022). Detection of microplastics in human lung tissue using μFTIR spectroscopy. Science of the Total Environment, 831, 154907.",
          url: "https://doi.org/10.1016/j.scitotenv.2022.154907",
        },
        {
          stat: '"Found in 77% of blood samples — 2022 Dutch study"',
          citation:
            "Leslie, H. A., et al. (2022). Discovery and quantification of plastic particle pollution in human blood. Environment International, 163, 107199.",
          url: "https://doi.org/10.1016/j.envint.2022.107199",
        },
        {
          stat: '"Microplastics found in all 6 human placenta samples tested in 2020"',
          citation:
            "Ragusa, A., et al. (2021). Plasticenta: First evidence of microplastics in human placenta. Environment International, 146, 106274.",
          url: "https://doi.org/10.1016/j.envint.2020.106274",
        },
        {
          stat: '"Over 300 chemicals found in common plastics"',
          citation:
            "Groh, K. J., et al. (2019). Overview of known plastic packaging-associated chemicals and their hazards. Science of the Total Environment, 651, 3253–3268.",
          url: "https://doi.org/10.1016/j.scitotenv.2018.10.015",
        },
      ],
    },
    {
      category: "Corporate Accountability",
      color: "hsl(262 60% 50%)",
      icon: "🏭",
      refs: [
        {
          stat: '"Alliance to End Plastic Waste achieved only 0.2% of its diversion target"',
          citation:
            "Gore-Langton, L. (2023). Alliance to End Plastic Waste Scorecard. Minderoo Foundation / Break Free From Plastic.",
          url: "https://www.minderoo.org/",
        },
        {
          stat: '"Industry circular economy narratives obscure lack of production reduction"',
          citation:
            "Mah, A. (2021). Future-proofing capitalism: The paradox of the circular economy for plastics. Global Environmental Politics, 21(2), 121–142. MIT Press.",
          url: "https://doi.org/10.1162/glep_a_00592",
        },
      ],
    },
  ];

  const additionalContext = [
    {
      type: "Course Connection",
      icon: "📚",
      text: "Environmental change, human impacts on ecosystems, and social responsibility are core themes in the Anthropocene literature — this project applies them to the microplastics crisis.",
    },
    {
      type: "Research Questions",
      icon: "❓",
      text: "This project investigates: (1) What are microplastics and how do they enter our environment? (2) What are their environmental and biological impacts? (3) What do they reveal about human responsibility in the Anthropocene?",
    },
    {
      type: "Methodology",
      icon: "🔍",
      text: "Statistics are drawn from peer-reviewed studies and credible institutions (WWF, FAO, IUCN). The two primary scholarly sources anchor the core arguments; additional references support individual claims.",
    },
  ];

  return (
    <section id="sources" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal text-center mb-16">
          <span className="source-badge mb-4 inline-block">Academic Grounding</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Sources &amp;{" "}
            <span className="gradient-text">References</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            All statistics and claims on this site are drawn from peer-reviewed research
            or credible institutional reports. Primary scholarly sources are listed first,
            followed by additional references by topic.
          </p>
        </div>

        {/* Primary scholarly sources */}
        <div className="section-reveal mb-4">
          <h3 className="text-lg font-bold uppercase tracking-wider text-muted-foreground mb-5 flex items-center gap-2">
            <span className="w-6 h-0.5 bg-primary inline-block" />
            Primary Scholarly Sources
          </h3>
        </div>
        <div className="section-reveal space-y-6 mb-14">
          {primarySources.map((source) => (
            <div
              key={source.id}
              className="bg-white border border-border rounded-3xl p-8 shadow-sm"
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold text-white flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, hsl(198 80% 35%), hsl(158 60% 40%))" }}
                >
                  {source.id}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="source-badge">Scholarly Source</span>
                    <span className="text-xs text-muted-foreground">{source.journal} · {source.year}</span>
                  </div>
                  <h3 className="font-bold text-lg">{source.shortTitle}</h3>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Key Findings
                  </h4>
                  <ul className="space-y-2">
                    {source.keyFindings.map((finding, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <svg className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {finding}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Relevance to This Project
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{source.relevance}</p>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                  >
                    View Source
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-xl border border-border">
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
                  Full Citation (APA)
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-mono">{source.citation}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional references by category */}
        <div className="section-reveal mb-4">
          <h3 className="text-lg font-bold uppercase tracking-wider text-muted-foreground mb-5 flex items-center gap-2">
            <span className="w-6 h-0.5 bg-secondary inline-block" />
            Additional References by Topic
          </h3>
          <p className="text-sm text-muted-foreground mb-8">
            Each statistic and factual claim used throughout this site is sourced below,
            organized by the section in which it appears.
          </p>
        </div>

        <div className="section-reveal space-y-6 mb-12">
          {additionalRefs.map((group, gi) => (
            <div key={gi} className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm">
              <div
                className="flex items-center gap-3 px-6 py-4"
                style={{ background: `${group.color}10`, borderBottom: `2px solid ${group.color}25` }}
              >
                <span className="text-xl">{group.icon}</span>
                <h4 className="font-bold" style={{ color: group.color }}>{group.category}</h4>
              </div>
              <div className="divide-y divide-border">
                {group.refs.map((ref, ri) => (
                  <div key={ri} className="px-6 py-5">
                    <div className="flex flex-col md:flex-row md:items-start gap-3">
                      <div className="flex-1">
                        <div
                          className="text-xs font-semibold mb-2 px-2 py-1 rounded inline-block"
                          style={{ background: `${group.color}10`, color: group.color }}
                        >
                          Claim: {ref.stat}
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed font-mono mt-2">
                          {ref.citation}
                        </p>
                      </div>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors hover:bg-muted"
                        style={{ color: group.color, borderColor: `${group.color}30` }}
                      >
                        Source
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional context */}
        <div className="section-reveal grid md:grid-cols-3 gap-5">
          {additionalContext.map((item, i) => (
            <div key={i} className="bg-white border border-border rounded-2xl p-6">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h4 className="font-bold mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                {item.type}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
