export default function Footer() {
  const sections = [
    { href: "#what-are", label: "What Are Microplastics?" },
    { href: "#how-they-enter", label: "How They Enter Our World" },
    { href: "#health-impacts", label: "Health Impacts" },
    { href: "#anthropocene", label: "The Anthropocene" },
    { href: "#responsibility", label: "Social Responsibility" },
    { href: "#sources", label: "Sources" },
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white/70">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">μP</span>
              </div>
              <span className="text-white font-bold">Microplastics</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              An interactive infographic exploring microplastics, their impact on human health,
              and the environmental responsibility we all share in the Anthropocene.
            </p>
            <div className="text-xs">
              Created as an Unessay submission for an Environmental Studies course.
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Sections
            </h4>
            <ul className="space-y-2">
              {sections.map((s, i) => (
                <li key={i}>
                  <a href={s.href} className="text-sm hover:text-white transition-colors">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Key Sources
            </h4>
            <div className="space-y-3">
              <div className="text-xs leading-relaxed">
                <div className="text-white/90 font-medium mb-0.5">Eerkes-Medrano et al. (2015)</div>
                Microplastics in freshwater ecosystems — Springer Nature / Water Research
              </div>
              <div className="text-xs leading-relaxed">
                <div className="text-white/90 font-medium mb-0.5">Campanale et al. (2020)</div>
                Impact of Microplastics on Human Health — MDPI Nanomaterials
              </div>
            </div>

            <div className="mt-6 p-3 bg-white/5 rounded-xl border border-white/10 text-xs leading-relaxed">
              <strong className="text-white/90">Course Themes Addressed:</strong>{" "}
              Environmental change, human impacts on ecosystems, social responsibility,
              and the Anthropocene.
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div>
            This website is an academic submission. All factual claims are backed by
            peer-reviewed research. This is not professional medical or environmental advice.
          </div>
          <div className="text-white/40">
            Unessay · Environmental Studies · {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </footer>
  );
}
