const aviationSkills = [
  'AVSEC Training', 'BCAS Regulations', 'Pre-Embarkation Search',
  'Hold Baggage Screening', 'CISF Liaison', 'X-Ray Analysis',
  'Threat Assessment', 'DFMD / WTMD', 'ETD Operations',
  'Airside Access Control', 'Incident Reporting', 'Aviation Law',
]

const cyberSkills = [
  'Network Security', 'SIEM Tools', 'Log Analysis',
  'Threat Intelligence', 'Digital Forensics', 'Python for Cyber',
  'Ethical Hacking', 'Risk Assessment', 'MITRE ATT&CK',
  'Incident Response', 'Cloud Security', 'Compliance Frameworks',
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge-blue-pill mb-4 inline-flex">
            <span>⚡</span>
            <span>TECHNICAL MATRIX</span>
          </span>
          <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Skills & <span className="text-[#0070F3]">Competencies</span>.
          </h2>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Core skill sets across aviation security protocols and cybersecurity fundamentals.
          </p>
        </div>

        {/* Skill Clusters */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {/* Aviation Core */}
          <div className="portfolio-card-light border-blue-200">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
              <span className="text-3xl">✈️</span>
              <h3 className="font-outfit font-bold text-2xl text-slate-900">Aviation Security Core</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {aviationSkills.map(skill => (
                <span
                  key={skill}
                  className="font-mono-code text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-3.5 py-1.5 rounded-lg shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Cyber Core */}
          <div className="portfolio-card-light border-blue-200">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
              <span className="text-3xl">🛡️</span>
              <h3 className="font-outfit font-bold text-2xl text-slate-900">Cybersecurity & Defense</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {cyberSkills.map(skill => (
                <span
                  key={skill}
                  className="font-mono-code text-xs font-semibold bg-blue-50 text-[#0070F3] border border-blue-200 px-3.5 py-1.5 rounded-lg shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
