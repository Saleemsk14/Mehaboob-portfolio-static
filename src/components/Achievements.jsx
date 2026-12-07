const featuredHonor = {
  icon: '✈️',
  title: 'Wings India 2026 — Security Representative',
  org: 'Ministry of Civil Aviation, Government of India',
  badge: 'Ministry Event',
  desc: "Appointed Security Representative for India's flagship civil aviation show organized by the Ministry of Civil Aviation.",
}

const otherHonors = [
  {
    icon: '🎖️',
    title: 'BCAS Special Recognition Badge',
    org: 'Bureau of Civil Aviation Security, Government of India',
    badge: 'Government Honor',
    desc: 'Awarded Special Recognition for outstanding aviation security compliance, dedication, and operational excellence across airport station workflows.',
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
    <section id="achievements" className="py-10 sm:py-12 lg:py-14 bg-[#F8FAFC] border-t border-slate-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="badge-blue-pill mb-3 inline-flex">
            <span>🏆</span>
            <span>HONORS &amp; RECOGNITION</span>
          </span>
          <h2 className="section-heading">
            Achievements &amp; <span className="text-[#0070F3]">Milestones</span>.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Official government badges, ministry event appointments, and security platform honors.
          </p>
        </div>

        {/* Top Horizontal Highlight Box: Wings India 2026 */}
        <div className="mb-4 sm:mb-5 bg-gradient-to-r from-sky-50 via-white to-amber-50/70 border border-blue-200 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-100/80 border border-blue-200 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0 text-[#0070F3]">
                {featuredHonor.icon}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#0070F3] bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                    ★ Featured Highlight
                  </span>
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100/80 border border-amber-200 px-2.5 py-0.5 rounded-full">
                    {featuredHonor.badge}
                  </span>
                </div>
                <h3 className="font-outfit font-bold text-lg sm:text-xl text-[#0F172A] leading-snug">
                  {featuredHonor.title}
                </h3>
                <div className="font-mono-code text-xs font-semibold text-[#0070F3] mt-0.5">
                  {featuredHonor.org}
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed md:max-w-sm lg:max-w-md border-t md:border-t-0 md:border-l border-slate-200 pt-3 md:pt-0 md:pl-6">
              {featuredHonor.desc}
            </p>
          </div>
        </div>

        {/* Remaining Honors in Compact Box Row / 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {otherHonors.map(h => (
            <article
              key={h.title}
              className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between gap-2.5 shadow-sm hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-base flex-shrink-0 text-amber-700">
                    {h.icon}
                  </div>
                  <span className="font-mono-code text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full truncate">
                    {h.badge}
                  </span>
                </div>

                <div className="pb-2 border-b border-slate-100">
                  <h3 className="font-outfit font-bold text-base text-[#0F172A] leading-snug">
                    {h.title}
                  </h3>
                  <div className="font-mono-code text-[11px] text-[#0070F3] font-semibold mt-0.5 leading-snug">
                    {h.org}
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {h.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
