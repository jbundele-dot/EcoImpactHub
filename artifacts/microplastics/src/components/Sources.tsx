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
      text: "All factual claims are grounded in peer-reviewed research. The two primary scholarly sources were chosen for their direct relevance to freshwater contamination and human health impacts.",
    },
  ];

  return (
    <section id="sources" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal text-center mb-16">
          <span className="source-badge mb-4 inline-block">Academic Grounding</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Scholarly{" "}
            <span className="gradient-text">Sources</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            This project is grounded in peer-reviewed research from two scholarly sources.
            All health and environmental claims are supported by scientific evidence.
          </p>
        </div>

        {/* Primary sources */}
        <div className="section-reveal space-y-6 mb-12">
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

              {/* Full citation */}
              <div className="mt-6 p-4 bg-muted/50 rounded-xl border border-border">
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
                  Full Citation (APA)
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-mono">{source.citation}</p>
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
