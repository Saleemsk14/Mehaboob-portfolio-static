const links = [
  { href: '#hero', label: 'Home' },
  { href: '#aviation', label: 'Aviation' },
  { href: '#experience', label: 'Experience' },
  { href: '#cyber', label: 'Learning' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certs' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200 py-12 font-outfit">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0070F3] text-white flex items-center justify-center font-outfit font-extrabold text-sm shadow-md">
              SM
            </div>
            <div>
              <div className="font-outfit font-extrabold text-[#0F172A] tracking-wider uppercase leading-none">
                SYED MEHABOOB
              </div>
              <div className="font-mono-code text-[10px] text-slate-500 font-semibold uppercase mt-0.5">
                Aviation Security Professional · RGIA Hyderabad
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-600">
            {links.map(l => (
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
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-code text-xs text-slate-500 font-medium">
          <div>© {year} Syed Mehaboob. All rights reserved.</div>
          <div>Aviation Security & Cybersecurity Portfolio</div>
        </div>

      </div>
    </footer>
  )
}
