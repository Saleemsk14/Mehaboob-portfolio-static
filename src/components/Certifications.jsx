const certs = [
  {
    icon: '✈️',
    title: 'Aviation Security Training (AVSEC)',
    issuer: 'Air India / BCAS / DGCA',
    status: 'Certified',
    accent: 'amber',
    desc: 'BCAS directives, pre-embarkation search, hold baggage screening, and airside security.',
  },
  {
    icon: '🎓',
    title: 'Google Cybersecurity Certificate',
    issuer: 'Google / Coursera',
    status: 'Completed',
    accent: 'blue',
    desc: 'SIEM tools, network security, Python for cyber, threat intelligence, and incident response.',
  },
  {
    icon: '🛡️',
    title: 'CC — Certified in Cybersecurity',
    issuer: 'ISC2 Security',
    status: 'Completed',
    accent: 'blue',
    desc: 'Foundational security principles, access controls, network security, and incident response.',
  },
  {
    icon: '🔬',
    title: 'SOC Level 1 Learning Path',
    issuer: 'TryHackMe Platform',
    status: 'In Progress',
    accent: 'blue',
    desc: 'Log analysis, SIEM concepts, alert triage, threat hunting, and digital forensics.',
  },
]

const sims = [
  {
    company: 'Mastercard',
    title: 'Cybersecurity Virtual Experience Program',
    icon: '💳',
    tasks: ['Phishing simulation analysis', 'Vulnerability assessment', 'Control recommendations', 'Incident documentation'],
  },
  {
    company: 'Telstra',
    title: 'Cybersecurity Job Simulation',
    icon: '📡',
    tasks: ['Malware incident analysis', 'Impact risk assessment', 'Containment strategy', 'Post-incident review'],
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-10 sm:py-12 lg:py-14 bg-white border-t border-slate-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="badge-blue-pill mb-3 inline-flex">
            <span>📜</span>
            <span>CREDENTIALS</span>
          </span>
          <h2 className="section-heading">
            Certifications &amp; <span className="text-[#0070F3]">Simulations</span>.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Formal aviation security certifications, IT credentials, and practical job simulations.
          </p>
        </div>

        {/* Row 1: 4 Compact Certification Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {certs.map(c => {
            const isInProgress = c.status === 'In Progress'
            const isAmber = c.accent === 'amber'
            return (
              <article
                key={c.title}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between gap-2.5 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center text-base flex-shrink-0 ${
                        isAmber
                          ? 'bg-amber-50 border-amber-200 text-amber-700'
                          : 'bg-blue-50 border-blue-100 text-[#0070F3]'
                      }`}
                    >
                      {c.icon}
                    </div>
                    <span
                      className={`font-mono-code text-xs font-semibold px-2 py-0.5 rounded-full border ${
                        isInProgress
                          ? 'text-amber-700 bg-amber-50 border-amber-200'
                          : 'text-emerald-700 bg-emerald-50 border-emerald-200'
                      }`}
                    >
                      {isInProgress ? `⏳ ${c.status}` : `✓ ${c.status}`}
                    </span>
                  </div>

                  <div className="pb-2 border-b border-slate-200/80">
                    <h3 className="font-outfit font-bold text-base text-[#0F172A] leading-snug">
                      {c.title}
                    </h3>
                    <div className="font-mono-code text-xs text-[#0070F3] font-medium mt-0.5 leading-snug">
                      {c.issuer}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        {/* Row 2: Compact Forage Virtual Job Simulations */}
        <div className="mt-4 bg-gradient-to-r from-sky-50/70 via-[#F8FAFC] to-blue-50/70 border border-blue-200/80 rounded-xl p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="font-outfit font-bold text-sm sm:text-base text-[#0F172A]">
              Forage Virtual Job Simulations
            </h3>
            <span className="font-mono-code text-xs font-medium text-[#0070F3]">
              Scenario-Based Practice
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sims.map(s => (
              <div
                key={s.company}
                className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-base flex-shrink-0">
                    {s.icon}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-outfit font-bold text-sm text-[#0F172A] leading-tight">
                      {s.company}
                    </h4>
                    <p className="font-mono-code text-xs text-[#0070F3] font-medium truncate">
                      {s.title}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {s.tasks.map(t => (
                    <span
                      key={t}
                      className="font-mono-code text-xs text-slate-600 bg-[#F8FAFC] border border-slate-200 px-2 py-0.5 rounded-md"
                    >
                      • {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
