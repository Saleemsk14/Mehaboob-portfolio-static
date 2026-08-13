const stats = [
  { value: '70+', label: 'Labs Completed', icon: '🔬' },
  { value: '12', label: 'Badges Earned', icon: '🏅' },
  { value: 'Top 10%', label: 'Global Rank', icon: '🏆' },
  { value: 'Active', label: 'Daily Practice', icon: '⚡' },
]

const topics = [
  { icon: '🌐', title: 'Network Fundamentals', status: 'Completed', pct: 100, chips: ['TCP/IP & DNS', 'Wireshark Analysis', 'tcpdump Captures'] },
  { icon: '🖥️', title: 'SOC Operations', status: 'In Progress', pct: 75, chips: ['SIEM Alert Triage', 'Log Analysis', 'SOC L1 Workflow'] },
  { icon: '🔬', title: 'Digital Forensics', status: 'In Progress', pct: 60, chips: ['Evidence Collection', 'Memory Imaging', 'Chain of Custody'] },
  { icon: '🎯', title: 'Threat Intelligence', status: 'Learning', pct: 45, chips: ['MITRE ATT&CK', 'Threat Profiling', 'IOC & TTP Mapping'] },
  { icon: '🦠', title: 'Malware Analysis', status: 'Learning', pct: 40, chips: ['Static Analysis', 'Dynamic Sandbox', 'Reverse Basics'] },
  { icon: '⚔️', title: 'Ethical Hacking', status: 'Learning', pct: 50, chips: ['Pentest Recon', 'Exploitation', 'Post-Exploit'] },
  { icon: '☁️', title: 'Cloud Security', status: 'Exploring', pct: 25, chips: ['AWS IAM Security', 'Audit Trail', 'Misconfig Check'] },
  { icon: '📜', title: 'Compliance & Frameworks', status: 'Completed', pct: 100, chips: ['ISO 27001', 'NIST Framework', 'Risk Assessment'] },
]

export default function CyberLearningJourney() {
  return (
    <section id="cyber" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge-blue-pill mb-4 inline-flex">
            <span>🔬</span>
            <span>CYBERSECURITY RESEARCH</span>
          </span>
          <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Cyber Learning & <span className="text-[#0070F3]">Labs</span>.
          </h2>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Practical hands-on learning on TryHackMe, focusing on defensive security, SOC operations, and threat analysis.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12 max-w-5xl mx-auto">
          {stats.map(s => (
            <div key={s.label} className="portfolio-card-light text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="font-outfit text-3xl font-extrabold text-[#0070F3] mb-1">{s.value}</div>
              <div className="font-mono-code text-xs text-slate-500 font-semibold">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Competencies Grid */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {topics.map(t => (
            <div key={t.title} className="portfolio-card-light flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{t.icon}</span>
                    <h3 className="font-outfit font-bold text-slate-900 text-lg">{t.title}</h3>
                  </div>
                  <span className="font-mono-code text-[10px] font-bold text-[#0070F3] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-md">
                    {t.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {t.chips.map(chip => (
                    <span key={chip} className="font-mono-code text-xs text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md">
                      • {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between font-mono-code text-xs text-slate-500 mb-1.5 font-semibold">
                  <span>Progress</span>
                  <span className="text-[#0070F3] font-bold">{t.pct}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div className="h-full bg-[#0070F3] rounded-full" style={{ width: `${t.pct}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
