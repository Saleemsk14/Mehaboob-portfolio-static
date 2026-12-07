import { SITE_CONFIG } from '../config/site'

const linkRows = [
  [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#aviation', label: 'Aviation' },
    { href: '#experience', label: 'Experience' },
    { href: '#cyber', label: 'Learning' },
  ],
  [
    { href: '#certifications', label: 'Certs' },
    { href: '#achievements', label: 'Achievements' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ],
]

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden bg-white text-slate-600 border-t border-slate-200 pt-10 pb-6 sm:pb-8">
      {/* Oversized bottom-cropped background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-0 flex justify-center overflow-hidden"
      >
        <span className="font-outfit font-black uppercase whitespace-nowrap text-[clamp(3.1rem,15.5vw,15rem)] leading-[0.75] tracking-[-0.02em] text-[#0B2A5B]/[0.12] translate-y-[26%]">
          THANK YOU
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            {SITE_CONFIG.aircraftLogo && (
              <img
                src={SITE_CONFIG.aircraftLogo}
                alt="Aircraft"
                className="h-11 w-11 object-contain mix-blend-multiply flex-shrink-0"
              />
            )}
            <div>
              <div className="font-outfit font-extrabold text-[#0F172A] tracking-wider uppercase leading-none">
                SYED MEHABOOB
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-500 font-medium mt-1">
                Aviation Security Professional · RGIA Hyderabad
              </div>
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-2 text-xs font-semibold text-slate-600">
            {linkRows.map((row, rowIdx) => (
              <div key={rowIdx} className="flex flex-wrap md:justify-end gap-x-5 gap-y-1.5">
                {row.map(l => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={e => scrollTo(e, l.href)}
                    className="hover:text-[#0070F3] transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-16 sm:pt-24 lg:pt-28 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-code text-xs text-slate-500 font-medium">
          <div>© {year} Syed Mehaboob. All rights reserved.</div>
          <div>Aviation Security & Cybersecurity Portfolio</div>
        </div>

      </div>
    </footer>
  )
}
