export default function About() {
  const mindsetFlow = [
    { icon: '🎯', label: 'Operational Discipline', detail: 'Strict adherence to BCAS & ICAO airport security directives and SOPs.' },
    { icon: '🔍', label: 'Threat Vigilance', detail: 'Expertise in baggage BIS systems, WTMD, DFMD, & Explosive Trace Detection (ETD).' },
    { icon: '📚', label: 'Cybersecurity Focus', detail: 'Translating airside threat awareness into digital SOC log analysis & threat research.' },
    { icon: '🛡️', label: 'Security-First Mindset', detail: 'Proactive threat hunting, perimeter protection, & risk mitigation.' },
  ]

  return (
    <section id="about" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge-blue-pill mb-4 inline-flex">
            <span>💡</span>
            <span>ABOUT & MINDSET</span>
          </span>
          <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Protecting Operations, <span className="text-[#0070F3]">Building Cyber Resilience</span>.
          </h2>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Transitioning over 4 years of physical perimeter and aviation security expertise into defensive cybersecurity and SOC operations.
          </p>
        </div>

        {/* Quote Card */}
        <div className="portfolio-card-light max-w-4xl mx-auto mb-12 text-center border-blue-200 bg-blue-50/30">
          <div className="w-12 h-12 rounded-2xl bg-[#0070F3] text-white flex items-center justify-center text-2xl mx-auto mb-4 shadow-md">
            💡
          </div>
          <blockquote className="font-outfit text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed mb-4">
            "Security — whether protecting a passenger aircraft on an airport apron or analyzing network log anomalies — relies on the exact same core principles: <span className="text-[#0070F3]">discipline, vigilance, and constant learning</span>."
          </blockquote>
          <div className="font-mono-code text-xs font-bold text-slate-500 tracking-wider">
            — SYED MEHABOOB · AVIATION SECURITY PROFESSIONAL & CYBER LEARNER
          </div>
        </div>

        {/* Mindset Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {mindsetFlow.map(item => (
            <div key={item.label} className="portfolio-card-light flex flex-col items-center text-center">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-outfit font-bold text-slate-900 text-lg mb-2">{item.label}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
