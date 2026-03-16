import { citations } from "../citations";

export default function Sources() {
  const primaryIds = [5, 6];
  const primarySources = citations.filter((c) => primaryIds.includes(c.id));

  const groups = [
    { label: "Ocean & Production", ids: [1, 2, 4] },
    { label: "Freshwater & Pathways", ids: [5, 7, 8, 9, 10, 11] },
    { label: "Human Health", ids: [3, 6, 12, 13, 14, 15] },
    { label: "Anthropocene History", ids: [16, 17, 18, 4] },
    { label: "Corporate Accountability", ids: [19, 20] },
    { label: "Remote Contamination", ids: [10, 21] },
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
      text: "This project investigates: (1) What are microplastics? (2) What are their environmental and biological impacts? (3) What do they reveal about human responsibility in the Anthropocene?",
    },
    {
      type: "How to Read Citations",
      icon: "🔢",
      text: "Numbered superscripts (e.g. ¹ ²) throughout the site link back here. Hover over a superscript to see a quick preview of the source, or click to jump to the full reference list below.",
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
            Every statistic and factual claim throughout this site carries a numbered citation.
            Hover any superscript number for a quick source preview, or browse the full
            reference list below.
          </p>
        </div>

        {/* How citations work */}
        <div className="section-reveal grid md:grid-cols-3 gap-5 mb-14">
          {additionalContext.map((item, i) => (
            <div key={i} className="bg-white border border-border rounded-2xl p-6">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h4 className="font-bold mb-2 text-sm uppercase tracking-wider text-muted-foreground">{item.type}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Primary scholarly sources — detailed cards */}
        <div className="section-reveal mb-4">
          <h3 className="text-base font-bold uppercase tracking-wider text-muted-foreground mb-5 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary inline-block rounded" />
            Primary Scholarly Sources
            <span className="w-8 h-0.5 bg-primary inline-block rounded" />
          </h3>
        </div>

        <div className="section-reveal space-y-5 mb-14">
          {primarySources.map((source) => (
            <div key={source.id} className="bg-white border border-border rounded-3xl p-8 shadow-sm">
              <div className="flex items-start gap-4 mb-5">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold text-white flex-shrink-0 hover:opacity-80 transition-opacity"
                  style={{ background: "linear-gradient(135deg, hsl(198 80% 35%), hsl(158 60% 40%))" }}
                  title="Open source"
                >
                  {source.id}
                </a>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="source-badge">Scholarly Source</span>
                    <span className="text-xs text-muted-foreground">{source.journal}{source.vol ? ` · ${source.vol}` : ""} · {source.year}</span>
                  </div>
                  <h3 className="font-bold text-base leading-snug">{source.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{source.authors}</p>
                </div>
              </div>

              <div className="p-4 bg-muted/50 rounded-xl border border-border flex items-start justify-between gap-4">
                <p className="text-xs text-muted-foreground leading-relaxed font-mono flex-1">
                  {source.authors} ({source.year}). {source.title}. <em>{source.journal}</em>{source.vol ? `, ${source.vol}` : ""}.
                </p>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  View
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Full numbered reference list */}
        <div className="section-reveal mb-4">
          <h3 className="text-base font-bold uppercase tracking-wider text-muted-foreground mb-5 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-secondary inline-block rounded" />
            All References — Numbered Bibliography
            <span className="w-8 h-0.5 bg-secondary inline-block rounded" />
          </h3>
        </div>

        <div className="section-reveal bg-white border border-border rounded-3xl overflow-hidden shadow-sm">
          <div className="divide-y divide-border">
            {citations.map((cite) => (
              <div key={cite.id} id={`ref-${cite.id}`} className="flex items-start gap-4 px-6 py-4 hover:bg-muted/30 transition-colors group">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5"
                  style={{ background: "linear-gradient(135deg, hsl(198 80% 35%), hsl(158 60% 40%))" }}
                >
                  {cite.id}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-relaxed text-foreground">
                    {cite.authors} ({cite.year}). {cite.title}.{" "}
                    <em className="text-muted-foreground">{cite.journal}</em>
                    {cite.vol ? <span className="text-muted-foreground">, {cite.vol}</span> : null}.
                  </p>
                </div>
                <a
                  href={cite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline mt-1"
                  title="Open source"
                >
                  Link
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>

        <p className="section-reveal text-xs text-muted-foreground text-center mt-6">
          Citations formatted in APA style. Hover over any numbered superscript on this page to preview its source.
        </p>
      </div>
    </section>
  );
}
