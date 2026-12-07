import HeroImageCard from './HeroImageCard'

const metrics = [
  { value: '4+ Yrs', label: 'Aviation Security' },
  { value: '70+', label: 'Cyber Labs' },
  { value: 'Top 10%', label: 'TryHackMe Rank' },
  { value: 'BCAS', label: 'Recognized' },
]

const mindsetFlow = [
  { icon: '🎯', label: 'Operational Discipline', detail: 'Strict adherence to BCAS & ICAO airport security directives and SOPs.' },
  { icon: '🔍', label: 'Threat Vigilance', detail: 'Expertise in baggage BIS systems, WTMD, DFMD, & Explosive Trace Detection (ETD).' },
  { icon: '📚', label: 'Cybersecurity Focus', detail: 'Translating airside threat awareness into digital SOC log analysis & threat research.' },
  { icon: '🛡️', label: 'Security-First Mindset', detail: 'Proactive threat hunting, perimeter protection, & risk mitigation.' },
]

const aviationRibbonPoints = [
  'AVSEC Training',
  'BCAS Regulations',
  'Pre-Embarkation Search',
  'Hold Baggage Screening',
  'CISF Liaison',
  'X-Ray Analysis',
  'Threat Assessment',
  'DFMD / WTMD',
  'ETD Operations',
  'Airside Access Control',
  'Incident Reporting',
  'Aviation Law',
]

const cyberRibbonPoints = [
  'Network Security',
  'SIEM Tools',
  'Log Analysis',
  'Threat Intelligence',
  'Digital Forensics',
  'Python for Cyber',
  'Ethical Hacking',
  'Risk Assessment',
  'MITRE ATT&CK',
  'Incident Response',
  'Cloud Security',
  'Compliance Frameworks',
]

export default function About() {
  return (
    <section id="about" className="pt-14 sm:pt-16 lg:pt-20 pb-6 sm:pb-8 bg-white border-t border-slate-200 scroll-mt-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="badge-blue-pill mb-3 inline-flex">
            <span>💡</span>
            <span>ABOUT &amp; SKILLS</span>
          </span>
          <h2 className="section-heading">
            Protecting Operations, <span className="text-[#0070F3]">Building Cyber Resilience</span>.
          </h2>
        </div>

        {/* Portrait + Bio + Quote + Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6 sm:mb-8">
          {/* Left 5 Cols: Portrait */}
          <div className="lg:col-span-5">
            <HeroImageCard />
          </div>

          {/* Right 7 Cols: Narrative, Quote & 4 Key Metrics */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold text-[#0070F3] bg-blue-50 border border-blue-100 px-3 py-1 rounded-md">
              <span>Air India Ground Services · Vistara · IndiGo</span>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Transitioning hands-on airport threat detection, access control, and regulatory compliance expertise at Rajiv Gandhi International Airport (RGIA) into defensive cybersecurity, log analysis, and SOC operations.
            </p>

            <blockquote className="border-l-4 border-[#0070F3] pl-4 py-2 bg-[#F8FAFC] rounded-r-xl pr-3">
              <p className="font-outfit text-base sm:text-lg font-bold text-slate-900 leading-snug">
                "Security—whether protecting a passenger aircraft on an airport apron or analyzing network log anomalies—relies on the exact same core principles:{' '}
                <span className="text-[#0070F3]">discipline, vigilance, and constant learning</span>."
              </p>
            </blockquote>

            {/* 4-Metric Proof Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {metrics.map(item => (
                <div
                  key={item.label}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-3 text-center hover:border-blue-200 transition-colors"
                >
                  <div className="font-outfit text-lg sm:text-xl font-extrabold text-[#0070F3] leading-tight">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-600 font-medium mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mindset Pillars Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {mindsetFlow.map(item => (
            <div key={item.label} className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 flex flex-col items-start gap-1.5 hover:bg-white hover:border-blue-200 transition-all">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">{item.icon}</span>
                <h3 className="font-outfit font-bold text-[#0F172A] text-base leading-snug">{item.label}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom Transparent Opposing Scroll Ribbons (No Boxes, No Headings) */}
      <div className="w-full mt-8 sm:mt-10 space-y-1.5 overflow-hidden bg-transparent" aria-label="Aviation and Cybersecurity capability ribbons">
        {/* Row 1: Aviation Points (Right -> Left) */}
        <div className="ribbon-row ribbon-mask overflow-hidden py-1.5 bg-transparent border-y border-slate-200/60">
          <div className="ribbon-track-rtl items-center">
            {[...aviationRibbonPoints, ...aviationRibbonPoints].map((point, idx) => (
              <span
                key={`av-${idx}`}
                className="flex items-center gap-5 px-3 font-mono-code text-xs sm:text-sm font-semibold tracking-wide text-amber-800 whitespace-nowrap uppercase"
              >
                <span>{point}</span>
                <span className="text-amber-500" aria-hidden="true">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* Row 2: Cybersecurity Points (Left -> Right) */}
        <div className="ribbon-row ribbon-mask overflow-hidden py-1.5 bg-transparent border-b border-slate-200/60">
          <div className="ribbon-track-ltr items-center">
            {[...cyberRibbonPoints, ...cyberRibbonPoints].map((point, idx) => (
              <span
                key={`cy-${idx}`}
                className="flex items-center gap-5 px-3 font-mono-code text-xs sm:text-sm font-semibold tracking-wide text-[#0070F3] whitespace-nowrap uppercase"
              >
                <span>{point}</span>
                <span className="text-sky-400" aria-hidden="true">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
