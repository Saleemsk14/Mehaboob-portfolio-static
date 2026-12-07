import { useEffect } from 'react'
import { SITE_CONFIG } from '../config/site'

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const handleKeyDown = e => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden my-8"
        onClick={e => e.stopPropagation()}
      >
        {/* Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200">
          <h2 id="resume-modal-title" className="font-outfit font-bold text-lg text-slate-900">
            Curriculum Vitae — {SITE_CONFIG.name}
          </h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary-blue py-2 px-4 text-xs"
            >
              <span>🖨️ Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-white transition-colors"
              aria-label="Close resume modal"
            >
              ✕ Close
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div id="resume-print-area" className="p-6 sm:p-8 space-y-6 text-slate-800 max-h-[75vh] overflow-y-auto">
          <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-[#0F172A] uppercase tracking-tight">
                {SITE_CONFIG.name}
              </h2>
              <p className="text-sm font-semibold text-[#0070F3]">
                {SITE_CONFIG.title}
              </p>
            </div>
            <div className="font-mono-code text-xs text-slate-500 sm:text-right">
              <div>{SITE_CONFIG.location}</div>
              <div>{SITE_CONFIG.email}</div>
            </div>
          </div>

          <div>
            <h3 className="font-outfit font-bold text-xs uppercase tracking-widest text-[#0070F3] mb-1.5">
              Professional Summary
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Aviation Security Professional with 4+ years of hands-on experience in airport security operations, BCAS compliance, CISF coordination, and passenger/baggage threat detection at RGIA Hyderabad. Actively transitioning into Defensive Cybersecurity &amp; SOC Operations through TryHackMe labs (Top 10% global rank), Google Cybersecurity Certificate, and ISC2 Certified in Cybersecurity (CC).
            </p>
          </div>

          <div>
            <h3 className="font-outfit font-bold text-xs uppercase tracking-widest text-[#0070F3] mb-2">
              Experience
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Air India Ground Services Ltd. — Aviation Security Professional</span>
                  <span className="font-mono-code text-xs text-slate-500">2023 – Present</span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  RGIA Hyderabad · CISF passenger &amp; baggage screening, pre-embarkation gate access control, BCAS SOP audits, Wings India 2026 Ministry Security Representative.
                </p>
              </div>
              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Vistara Airlines (TATA SIA) — Aviation Security Professional</span>
                  <span className="font-mono-code text-xs text-slate-500">2021 – 2023</span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  RGIA Hyderabad · DFMD / WTMD / BIS / ETD operation, 100% BCAS regulatory compliance, joint CISF threat mitigation.
                </p>
              </div>
              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>IndiGo Airlines — Aviation Security Professional</span>
                  <span className="font-mono-code text-xs text-slate-500">2019 – 2021</span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  RGIA Hyderabad · Passenger &amp; document verification, airside aircraft access control, dangerous goods protocol &amp; logging.
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-outfit font-bold text-xs uppercase tracking-widest text-[#0070F3] mb-2">
                Certifications &amp; Honors
              </h3>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                <li>Aviation Security Training (AVSEC) — Air India / BCAS / DGCA</li>
                <li>BCAS Special Recognition Badge — Government of India</li>
                <li>Google Cybersecurity Certificate — Coursera</li>
                <li>ISC2 Certified in Cybersecurity (CC)</li>
                <li>SOC Level 1 Learning Path — TryHackMe (In Progress)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-outfit font-bold text-xs uppercase tracking-widest text-[#0070F3] mb-2">
                Education &amp; Core Skills
              </h3>
              <p className="text-xs font-semibold text-slate-900">
                Bachelor of Commerce (B.Com)
              </p>
              <p className="text-xs text-slate-500 mb-2">
                Dr. B.R. Ambedkar Open University, Hyderabad
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Aviation:</strong> AVSEC, BCAS SOPs, X-Ray/BIS, DFMD/WTMD, ETD, Airside Access Control.<br />
                <strong>Cyber:</strong> SIEM, Log Analysis, Wireshark, MITRE ATT&amp;CK, Digital Forensics, Python, ISO 27001 / NIST.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
