import { useState, useEffect } from 'react'
import { SITE_CONFIG } from '../config/site'

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'aviation', label: 'Aviation' },
  { id: 'experience', label: 'Experience' },
  { id: 'cyber', label: 'Labs' },
  { id: 'certifications', label: 'Certs' },
  { id: 'achievements', label: 'Honors' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [logoError, setLogoError] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)

      const scrollBottom = window.innerHeight + window.scrollY
      const docHeight = document.documentElement.scrollHeight
      if (scrollBottom >= docHeight - 60) {
        setActiveSection('contact')
        return
      }

      const offset = 120
      let current = 'hero'
      for (const link of navLinks) {
        const el = document.getElementById(link.id)
        if (el && el.getBoundingClientRect().top <= offset) {
          current = link.id
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (e, id) => {
    e.preventDefault()
    setActiveSection(id)
    setMobileOpen(false)
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  const showAircraftImg = Boolean(SITE_CONFIG.aircraftLogo) && !logoError

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

        {/* Left Aircraft Image (renders once real image is provided in SITE_CONFIG.aircraftLogo) */}
        {showAircraftImg ? (
          <a
            href="#hero"
            onClick={e => scrollTo(e, 'hero')}
            aria-label="Home"
            className="flex items-center flex-shrink-0 group"
          >
            <img
              src={SITE_CONFIG.aircraftLogo}
              onError={() => setLogoError(true)}
              alt="Aircraft"
              className="h-11 w-11 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
            />
          </a>
        ) : (
          <div className="lg:hidden" aria-hidden="true" />
        )}

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-semibold text-slate-700">
          {navLinks.map(link => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={e => scrollTo(e, link.id)}
                className={`relative py-1 whitespace-nowrap transition-colors hover:text-[#0070F3] ${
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

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <a
            href="#contact"
            onClick={e => scrollTo(e, 'contact')}
            className="hidden sm:inline-flex btn-primary-blue text-xs font-bold py-2 px-4 whitespace-nowrap"
          >
            Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-950"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 max-h-[calc(100vh-4.25rem)] overflow-y-auto">
          {navLinks.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={e => scrollTo(e, link.id)}
              className={`block text-sm font-semibold py-2 border-b border-slate-100 ${
                activeSection === link.id ? 'text-[#0070F3]' : 'text-slate-700 hover:text-[#0070F3]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 sm:hidden">
            <a
              href="#contact"
              onClick={e => scrollTo(e, 'contact')}
              className="btn-primary-blue w-full justify-center text-xs font-bold py-2.5 px-5"
            >
              Connect With Me
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
