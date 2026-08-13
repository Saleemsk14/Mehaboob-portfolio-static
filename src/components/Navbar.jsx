import { useState, useEffect } from 'react'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'aviation', label: 'Aviation' },
    { id: 'experience', label: 'Experience' },
    { id: 'cyber', label: 'Learning' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certs' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ]

  const scrollTo = (e, id) => {
    e.preventDefault()
    setActiveSection(id)
    setMobileOpen(false)
    const target = id === 'home' ? '#hero' : `#${id}`
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top thin gradient line */}
      <div className="h-1 bg-gradient-to-r from-amber-400 via-[#0070F3] to-cyan-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left Brand Badge & Logo */}
        <a
          href="#hero"
          onClick={e => scrollTo(e, 'hero')}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#0070F3] flex items-center justify-center font-outfit font-extrabold text-white text-base shadow-md group-hover:bg-[#0059B3] transition-colors">
            SM
          </div>
          <div>
            <div className="font-outfit font-extrabold text-base text-[#0F172A] tracking-wider uppercase leading-none">
              SYED MEHABOOB
            </div>
            <div className="font-mono-code text-[10px] font-semibold text-slate-500 tracking-wider uppercase mt-0.5">
              AVIATION SECURITY PROFESSIONAL
            </div>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
          {navLinks.map(link => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={e => scrollTo(e, link.id)}
                className={`relative py-1 transition-colors hover:text-[#0070F3] ${
                  isActive ? 'text-[#0070F3] font-bold' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0070F3] rounded-full" />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={e => scrollTo(e, 'contact')}
            className="btn-primary-blue text-xs font-bold py-2.5 px-5"
          >
            Connect With Me
          </a>

          {/* Mobile drawer toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          {navLinks.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={e => scrollTo(e, link.id)}
              className="block text-sm font-semibold text-slate-700 hover:text-[#0070F3] py-2 border-b border-slate-100"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
