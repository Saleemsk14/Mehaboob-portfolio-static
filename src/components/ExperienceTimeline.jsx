const experiences = [
  {
    company: 'Air India Ground Services Ltd.',
    role: 'Aviation Security Professional',
    period: '2023 – Present',
    status: 'Current Executive Role',
    location: 'Rajiv Gandhi Intl Airport, Hyderabad',
    chips: [
      'CISF Passenger & Baggage Screening',
      'Pre-Embarkation Gate Access Control',
      'BCAS SOP Audits & Recurrent AVSEC',
      'Wings India 2026 Ministry Representative',
    ],
  },
  {
    company: 'Vistara Airlines (TATA SIA)',
    role: 'Aviation Security Professional',
    period: '2021 – 2023',
    status: '2 Years Tenure',
    location: 'Rajiv Gandhi Intl Airport, Hyderabad',
    chips: [
      'DFMD / WTMD / BIS / ETD Operator',
      '100% BCAS Regulatory Compliance',
      'CISF Joint Threat Mitigation',
    ],
  },
  {
    company: 'IndiGo Airlines',
    role: 'Aviation Security Professional',
    period: '2019 – 2021',
    status: '2 Years Tenure',
    location: 'Rajiv Gandhi Intl Airport, Hyderabad',
    chips: [
      'Passenger & Document Verification',
      'Airside Aircraft Access Control',
      'Dangerous Goods Protocol & Logging',
    ],
  },
]

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge-blue-pill mb-4 inline-flex">
            <span>🛩️</span>
            <span>CAREER FLIGHT PATH</span>
          </span>
          <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Professional <span className="text-[#0070F3]">Experience</span>.
          </h2>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Over 4 years of aviation security experience across three major Indian airlines at RGIA Hyderabad.
          </p>
        </div>

        {/* Timeline Cards Stack */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {experiences.map(exp => (
            <div key={exp.company} className="portfolio-card-light">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-200">
                <div>
                  <span className="font-mono-code text-[11px] font-bold text-[#0070F3] bg-blue-50 border border-blue-100 px-3 py-0.5 rounded-full inline-block mb-2">
                    {exp.status}
                  </span>
                  <h3 className="font-outfit font-bold text-2xl text-slate-900">{exp.company}</h3>
                  <p className="text-sm font-semibold text-[#0070F3] mt-0.5">{exp.role}</p>
                </div>
                <div className="sm:text-right">
                  <div className="font-outfit text-lg font-bold text-slate-900">{exp.period}</div>
                  <div className="font-mono-code text-xs text-slate-500 mt-0.5">{exp.location}</div>
                </div>
              </div>

              {/* Scope Chips */}
              <div className="grid sm:grid-cols-2 gap-3">
                {exp.chips.map((chip, j) => (
                  <div key={j} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
                    <span className="w-2 h-2 rounded-full bg-[#0070F3] flex-shrink-0" />
                    <span>{chip}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
