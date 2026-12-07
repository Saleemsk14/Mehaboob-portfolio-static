import { useState } from 'react'

const domains = [
  {
    id: 'screening',
    icon: '🛂',
    title: 'Passenger Security Screening',
    tag: 'Checkpoint Ops',
    chips: ['Full-Body Frisking', 'X-Ray Baggage Analysis', 'Behavior Detection'],
    status: 'CISF Regulated',
    detail: 'Executing passenger and carry-on baggage screening at Hyderabad International Airport checkpoints per CISF SOPs.',
  },
  {
    id: 'threat',
    icon: '🚨',
    title: 'Threat Detection Tech',
    tag: 'Screening Tech',
    chips: ['WTMD / DFMD', 'Baggage BIS Systems', 'Explosive Trace Detect (ETD)'],
    status: 'Threat Mitigation',
    detail: 'Rapid identification of prohibited items, dangerous goods, and organic/inorganic threat vectors.',
  },
  {
    id: 'bcas',
    icon: '📋',
    title: 'BCAS Regulatory Compliance',
    tag: 'Govt Regulations',
    chips: ['ASM & NSC Protocols', 'ICAO Annex 17', 'Audit Verified'],
    status: 'Government Standard',
    detail: 'Enforcing directives issued by the Bureau of Civil Aviation Security (Ministry of Civil Aviation).',
  },
  {
    id: 'apron',
    icon: '✈️',
    title: 'Aircraft & Apron Security',
    tag: 'Airside Ops',
    chips: ['Aircraft Access Control', 'Pre-Departure Search', 'Ramp Security'],
    status: 'Airside Enforced',
    detail: 'Securing physical perimeters around aircraft on airport aprons and monitoring airside staff movement.',
  },
  {
    id: 'ops',
    icon: '🏢',
    title: 'Airport Terminal Operations',
    tag: 'Terminal Security',
    chips: ['CISF Liaison', 'Station Operations', 'Ground Staff Coord'],
    status: 'Terminal Active',
    detail: 'Coordinating security workflows across airline operations, ground handling, and airport management.',
  },
  {
    id: 'training',
    icon: '🎓',
    title: 'Security Drills & Training',
    tag: 'AVSEC Certified',
    chips: ['Emergency Response Drills', 'Hold Baggage Search', 'AVSEC Recurrent'],
    status: 'Certified Level',
    detail: 'Active participant in mandatory AVSEC security drills and crisis response exercises.',
  },
  {
    id: 'access',
    icon: '🔐',
    title: 'Access Control Systems',
    tag: 'Perimeter Security',
    chips: ['Biometric Staff Badges', 'Identity Verification', 'Restricted Zone Pass'],
    status: 'Zone Secured',
    detail: 'Strict staff identity badge checks and biometric access control enforcement at restricted airport gates.',
  },
  {
    id: 'reporting',
    icon: '📊',
    title: 'Incident Logging & SOPs',
    tag: 'Documentation',
    chips: ['Deviations Logged', 'Non-Conformance Check', 'BCAS SOP Standard'],
    status: 'SOP Compliant',
    detail: 'Accurate logging of security breaches, incident reports, and operational compliance checks.',
  },
]

export default function AviationSecurity() {
  const [selectedId, setSelectedId] = useState('screening')
  const selectedNode = domains.find(d => d.id === selectedId) || domains[0]

  return (
    <section id="aviation" className="py-10 sm:py-12 lg:py-14 bg-[#F8FAFC] border-t border-slate-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header Pill & Title */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="badge-blue-pill mb-3 inline-flex">
            <span>✈️</span>
            <span>CORE EXPERTISE</span>
          </span>
          
          <h2 className="section-heading">
            Aviation Security <span className="text-[#0070F3]">Expertise</span>.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Hands-on operational domains across passenger screening, regulatory compliance, and airside threat detection.
          </p>
        </div>

        {/* BCAS Recognition Banner */}
        <div className="portfolio-card-light mb-6 border-amber-200 bg-amber-50/50">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-3xl flex-shrink-0 text-amber-700">
              🎖️
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-1.5">
                <span className="font-mono-code text-[10px] font-bold text-amber-700 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full">
                  SPECIAL RECOGNITION BADGE
                </span>
                <span className="font-mono-code text-[10px] font-bold text-emerald-700 bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 rounded-full">
                  ✓ BCAS VERIFIED
                </span>
              </div>
              <h3 className="font-outfit font-bold text-lg sm:text-xl text-[#0F172A] mb-1">
                Bureau of Civil Aviation Security (BCAS), Government of India
              </h3>
              <p className="text-sm text-slate-600">
                Awarded Special Recognition for outstanding aviation security compliance and operational excellence across airport operations.
              </p>
            </div>
          </div>
        </div>

        {/* Selector Tabs & Active Display */}
        <div>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2 mb-5">
            {domains.map(node => {
              const isSelected = selectedId === node.id
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center sm:justify-start gap-2 transition-all border text-left ${
                    isSelected
                      ? 'bg-[#0070F3] text-white border-[#0070F3] shadow-md'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-[#0070F3] hover:text-[#0070F3]'
                  }`}
                >
                  <span className="flex-shrink-0">{node.icon}</span>
                  <span className="leading-tight">{node.title}</span>
                </button>
              )
            })}
          </div>

          {/* Active Detail Display Card */}
          <div className="portfolio-card-light sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-2xl flex-shrink-0">
                  {selectedNode.icon}
                </div>
                <div>
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#0070F3] bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-100 inline-block mb-1">
                    {selectedNode.status}
                  </span>
                  <h3 className="font-outfit font-bold text-lg sm:text-xl text-[#0F172A]">{selectedNode.title}</h3>
                </div>
              </div>
              <div className="text-xs font-semibold text-slate-500">
                Category: <span className="text-[#0070F3]">{selectedNode.tag}</span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
              {selectedNode.detail}
            </p>

            <div className="flex flex-wrap gap-2">
              {selectedNode.chips.map(chip => (
                <span key={chip} className="font-mono-code text-xs font-semibold text-[#0284C7] bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-lg">
                  ✓ {chip}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
