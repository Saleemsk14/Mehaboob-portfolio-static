const honors = [
  {
    icon: '🎖️',
    title: 'BCAS Special Recognition Badge',
    org: 'Bureau of Civil Aviation Security, Government of India',
    badge: 'Government Honor',
    desc: 'Awarded Special Recognition for outstanding aviation security compliance, dedication, and operational excellence across airport station workflows.',
  },
  {
    icon: '✈️',
    title: 'Wings India 2026 — Security Representative',
    org: 'Ministry of Civil Aviation, Government of India',
    badge: 'Ministry Event',
    desc: 'Appointed Security Representative for India\'s flagship civil aviation show organized by the Ministry of Civil Aviation.',
  },
  {
    icon: '💻',
    title: 'Microsoft BlueHat India Participant',
    org: 'Microsoft Security Research',
    badge: 'Security Conference',
    desc: 'Invited participant engaging with leading security researchers, threat analysts, and vulnerability researchers.',
  },
  {
    icon: '🛡️',
    title: 'Telangana Shield Programme',
    org: 'Government of Telangana',
    badge: 'State Initiative',
    desc: 'Active participant in the state cybersecurity awareness, risk assessment, and threat defense initiative.',
  },
  {
    icon: '🏆',
    title: 'TryHackMe Top 10% Global Rank',
    org: 'TryHackMe Cybersecurity Platform',
    badge: 'Platform Honor',
    desc: 'Ranked in top 10% globally through consistent hands-on cybersecurity lab practice and SOC L1 scenario completion.',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge-blue-pill mb-4 inline-flex">
            <span>🏆</span>
            <span>HONORS & RECOGNITION</span>
          </span>
          <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Achievements & <span className="text-[#0070F3]">Recognitions</span>.
          </h2>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Official government badges, ministry event appointments, and security platform honors.
          </p>
        </div>

        {/* Honors Stack */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {honors.map(h => (
            <div key={h.title} className="portfolio-card-light flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-2xl flex-shrink-0 text-amber-700">
                  {h.icon}
                </div>
                <div>
                  <span className="font-mono-code text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded inline-block mb-1">
                    {h.badge}
                  </span>
                  <h3 className="font-outfit font-bold text-xl text-slate-900">{h.title}</h3>
                  <div className="font-mono-code text-xs text-slate-500 font-semibold">{h.org}</div>
                </div>
              </div>

              <div className="text-xs text-slate-600 max-w-xs sm:text-right leading-relaxed font-normal">
                {h.desc}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
