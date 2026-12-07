const experiences = [
  {
    step: '03 · Active',
    company: 'Air India Ground Services Ltd.',
    role: 'Aviation Security Professional',
    period: '2023 – Present',
    status: 'Current Executive Role',
    location: 'RGIA, Hyderabad',
    current: true,
    chips: [
      'CISF Passenger & Baggage Screening',
      'Pre-Embarkation Gate Access Control',
      'BCAS SOP Audits & Recurrent AVSEC',
      'Wings India 2026 Ministry Representative',
    ],
  },
  {
    step: '02',
    company: 'Vistara Airlines (TATA SIA)',
    role: 'Aviation Security Professional',
    period: '2021 – 2023',
    status: '2 Years Tenure',
    location: 'RGIA, Hyderabad',
    current: false,
    chips: [
      'DFMD / WTMD / BIS / ETD Operator',
      '100% BCAS Regulatory Compliance',
      'CISF Joint Threat Mitigation',
    ],
  },
  {
    step: '01',
    company: 'IndiGo Airlines',
    role: 'Aviation Security Professional',
    period: '2019 – 2021',
    status: '2 Years Tenure',
    location: 'RGIA, Hyderabad',
    current: false,
    chips: [
      'Passenger & Document Verification',
      'Airside Aircraft Access Control',
      'Dangerous Goods Protocol & Logging',
    ],
  },
]

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-10 sm:py-12 lg:py-14 bg-[#F8FAFC] border-t border-slate-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="badge-blue-pill mb-3 inline-flex">
            <span>🛩️</span>
            <span>CAREER FLIGHT PATH</span>
          </span>
          <h2 className="section-heading">
            Professional <span className="text-[#0070F3]">Experience</span>.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Over 4 years of aviation security experience across three major Indian airlines at RGIA Hyderabad.
          </p>
        </div>

        {/* Desktop Horizontal Flight-Path Rail */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-4 mb-3 relative px-6" aria-hidden="true">
          <div className="absolute top-1/2 -translate-y-1/2 h-0.5 bg-gradient-to-r from-[#0070F3] via-blue-300 to-slate-300" style={{ left: '16.666%', right: '16.666%' }} />
          {experiences.map(exp => (
            <div key={exp.company} className="relative z-10 flex flex-col items-center">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono-code text-xs font-bold border shadow-sm ${
                  exp.current
                    ? 'bg-[#0070F3] text-white border-[#0070F3]'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                {exp.current && <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />}
                <span>{exp.period}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 3-Column Career Cards (with vertical timeline rail on < lg) */}
        <div className="relative pl-5 lg:pl-0 border-l-2 border-blue-200 lg:border-l-0 grid grid-cols-1 lg:grid-cols-3 gap-4">
          {experiences.map(exp => (
            <article
              key={exp.company}
              className={`relative rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 border shadow-sm transition-all hover:shadow-md ${
                exp.current
                  ? 'bg-gradient-to-b from-blue-50/50 to-white border-blue-300'
                  : 'bg-white border-slate-200 hover:border-blue-200'
              }`}
            >
              {/* Mobile/Tablet Vertical Timeline Node */}
              <span
                aria-hidden="true"
                className={`lg:hidden absolute -left-[27px] top-6 w-3 h-3 rounded-full ring-4 ring-[#F8FAFC] ${
                  exp.current ? 'bg-[#0070F3]' : 'bg-slate-400'
                }`}
              />

              <div className="space-y-3">
                {/* Top Status & Period */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1.5 ${
                      exp.current
                        ? 'text-[#0070F3] bg-blue-50 border-blue-200'
                        : 'text-slate-600 bg-slate-50 border-slate-200'
                    }`}
                  >
                    {exp.current && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
                    <span>{exp.status}</span>
                  </span>

                  <span className="lg:hidden font-mono-code text-xs font-bold text-slate-700">
                    {exp.period}
                  </span>
                  <span className="hidden lg:inline-block font-mono-code text-[11px] font-semibold text-slate-400">
                    {exp.step}
                  </span>
                </div>

                {/* Company & Role Header */}
                <div className="pb-3 border-b border-slate-200/80">
                  <h3 className="font-outfit font-bold text-lg sm:text-xl text-[#0F172A] leading-snug">
                    {exp.company}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#0070F3] mt-0.5">
                    {exp.role}
                  </p>
                </div>

                {/* Compact Responsibility Checklist */}
                <ul className="space-y-2">
                  {exp.chips.map((chip, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-snug">
                      <span className="text-[#0070F3] font-bold mt-0.5 flex-shrink-0">✓</span>
                      <span>{chip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between font-mono-code text-[11px] text-slate-500">
                <span>📍 {exp.location}</span>
                <span className="font-semibold text-slate-700">{exp.period}</span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
