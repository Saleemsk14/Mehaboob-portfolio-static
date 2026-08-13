const certs = [
  {
    icon: '✈️',
    title: 'Aviation Security Training (AVSEC)',
    issuer: 'Air India / BCAS / DGCA',
    type: 'Government Aviation Cert',
    status: 'Certified',
    desc: 'BCAS directives, pre-embarkation passenger search, hold baggage screening, and airside security procedures.',
  },
  {
    icon: '🎓',
    title: 'Google Cybersecurity Certificate',
    issuer: 'Google / Coursera',
    type: 'Professional Credential',
    status: 'Completed',
    desc: 'SIEM tools, network security, Python for cybersecurity, threat intelligence, and incident response workflows.',
  },
  {
    icon: '🛡️',
    title: 'CC — Certified in Cybersecurity',
    issuer: 'ISC2 Security',
    type: 'Global Industry Cert',
    status: 'Completed',
    desc: 'ISC2 foundational certification covering security principles, access controls, network security, and incident response.',
  },
  {
    icon: '🔬',
    title: 'SOC Level 1 Learning Path',
    issuer: 'TryHackMe Platform',
    type: 'Hands-on Learning Path',
    status: 'In Progress',
    desc: 'Log analysis, SIEM concepts, alert triage, threat hunting, and digital forensics fundamentals.',
  },
]

const sims = [
  {
    company: 'Mastercard',
    title: 'Cybersecurity Virtual Experience Program',
    platform: 'Forage',
    icon: '💳',
    tasks: ['Phishing simulation analysis', 'Vulnerability assessment', 'Control recommendations', 'Incident documentation'],
  },
  {
    company: 'Telstra',
    title: 'Cybersecurity Job Simulation',
    platform: 'Forage',
    icon: '📡',
    tasks: ['Malware incident analysis', 'Impact risk assessment', 'Containment strategy', 'Post-incident review'],
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge-blue-pill mb-4 inline-flex">
            <span>📜</span>
            <span>CREDENTIALS</span>
          </span>
          <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Certifications & <span className="text-[#0070F3]">Simulations</span>.
          </h2>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Formal aviation security certifications, IT credentials, and practical job simulations.
          </p>
        </div>

        {/* Certifications List */}
        <div className="space-y-4 max-w-4xl mx-auto mb-12">
          {certs.map(c => (
            <div key={c.title} className="portfolio-card-light flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-2xl flex-shrink-0 text-[#0070F3]">
                  {c.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono-code text-[10px] font-bold text-[#0070F3] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
                      {c.type}
                    </span>
                    <span className="font-mono-code text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      ✓ {c.status}
                    </span>
                  </div>
                  <h3 className="font-outfit font-bold text-xl text-slate-900">{c.title}</h3>
                  <div className="font-mono-code text-xs text-slate-500 font-semibold">{c.issuer}</div>
                </div>
              </div>

              <div className="text-xs text-slate-600 max-w-xs sm:text-right leading-relaxed font-normal">
                {c.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Forage Virtual Job Simulations */}
        <div className="max-w-4xl mx-auto pt-8 border-t border-slate-200">
          <div className="font-mono-code text-xs font-bold text-slate-500 uppercase tracking-widest text-center mb-6">
            FORAGE VIRTUAL JOB SIMULATIONS
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {sims.map(s => (
              <div key={s.company} className="portfolio-card-light">
                <div className="flex items-center gap-3 mb-3 pb-3 border-b border-slate-200">
                  <span className="text-2xl">{s.icon}</span>
                  <div>
                    <h4 className="font-outfit font-bold text-lg text-slate-900">{s.company}</h4>
                    <p className="font-mono-code text-xs text-[#0070F3] font-semibold">{s.title}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.tasks.map(t => (
                    <span key={t} className="font-mono-code text-xs text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md">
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
