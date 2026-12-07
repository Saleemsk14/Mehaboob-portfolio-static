import { useState } from 'react'

const tracks = [
  {
    icon: '🌐',
    title: 'Network Fundamentals',
    status: 'Completed',
    tools: 'TCP/IP & DNS · Wireshark Analysis · tcpdump Captures',
  },
  {
    icon: '📜',
    title: 'Compliance & Frameworks',
    status: 'Completed',
    tools: 'ISO 27001 · NIST Framework · Risk Assessment',
  },
  {
    icon: '🖥️',
    title: 'SOC Operations',
    status: 'In Progress',
    tools: 'SIEM Alert Triage · Log Analysis · SOC L1 Workflow',
  },
  {
    icon: '🔬',
    title: 'Digital Forensics',
    status: 'In Progress',
    tools: 'Evidence Collection · Memory Imaging · Chain of Custody',
  },
  {
    icon: '⚔️',
    title: 'Ethical Hacking',
    status: 'Learning',
    tools: 'Pentest Recon · Exploitation · Post-Exploit',
  },
  {
    icon: '🎯',
    title: 'Threat Intelligence',
    status: 'Learning',
    tools: 'MITRE ATT&CK · Threat Profiling · IOC & TTP Mapping',
  },
  {
    icon: '🦠',
    title: 'Malware Analysis',
    status: 'Learning',
    tools: 'Static Analysis · Dynamic Sandbox · Reverse Basics',
  },
  {
    icon: '☁️',
    title: 'Cloud Security',
    status: 'Exploring',
    tools: 'AWS IAM Security · Audit Trail · Misconfig Check',
  },
]

const filters = [
  { id: 'all', label: 'All (8)' },
  { id: 'Completed', label: 'Completed (2)' },
  { id: 'In Progress', label: 'In Progress (2)' },
  { id: 'Learning', label: 'Learning & Exploring (4)' },
]

const statusStyles = {
  Completed: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  'In Progress': 'text-[#0070F3] bg-blue-50 border-blue-200',
  Learning: 'text-amber-700 bg-amber-50 border-amber-200',
  Exploring: 'text-slate-700 bg-slate-100 border-slate-200',
}

export default function CyberLearningJourney() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleTracks = tracks.filter(t => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'Learning') return t.status === 'Learning' || t.status === 'Exploring'
    return t.status === activeFilter
  })

  return (
    <section id="cyber" className="py-10 sm:py-12 lg:py-14 bg-white border-t border-slate-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="badge-blue-pill mb-3 inline-flex">
            <span>🔬</span>
            <span>CYBERSECURITY RESEARCH</span>
          </span>
          <h2 className="section-heading">
            Cyber Learning &amp; <span className="text-[#0070F3]">Labs</span>.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Practical hands-on learning on TryHackMe, focusing on defensive security, SOC operations, and threat analysis.
          </p>
        </div>

        {/* TryHackMe Metrics + Filter Toolbar */}
        <div className="mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-[#F8FAFC] border border-slate-200 rounded-2xl px-4 py-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono-code">
            <span className="font-outfit font-bold text-sm text-[#0F172A] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              TryHackMe
            </span>
            <span className="text-slate-700 font-semibold">70+ Labs</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-700 font-semibold">12 Badges</span>
            <span className="text-slate-300">|</span>
            <span className="text-[#0070F3] font-bold">Top 10% Rank</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filters.map(f => {
              const isActive = activeFilter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors border ${
                    isActive
                      ? 'bg-[#0070F3] text-white border-[#0070F3]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#0070F3] hover:text-[#0070F3]'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Flat 4-Column Grid (Zero Nested Boxes, Zero Percentages) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {visibleTracks.map(t => (
            <article
              key={t.title}
              className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between gap-2.5 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-base flex-shrink-0">
                    {t.icon}
                  </span>
                  <span
                    className={`font-mono-code text-xs font-semibold px-2 py-0.5 rounded-full border ${statusStyles[t.status]}`}
                  >
                    {t.status === 'Completed' ? `✓ ${t.status}` : t.status}
                  </span>
                </div>

                <h3 className="font-outfit font-bold text-base text-[#0F172A] leading-snug pb-2 border-b border-slate-200/80">
                  {t.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.tools}
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
