import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

const rolePrimaryWords = ['AVIATION', 'SECURITY', 'PROFESSIONAL']
const roleSecondaryWords = ['CYBERSECURITY', 'LEARNER']
const locationTokens = ['✦', 'HYDERABAD,', 'INDIA', '·', 'RGIA', '✦']

function MaskedWord({ children, delay = 0, reduced = false, className = '' }) {
  if (reduced) {
    return <span className={`inline-block ${className}`}>{children}</span>
  }

  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: '110%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.8, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero({ onOpenResume }) {
  const prefersReduced = useReducedMotion()

  const scrollToSection = (e, selector) => {
    e.preventDefault()
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="min-h-[100svh] pt-20 pb-12 sm:pt-24 sm:pb-16 flex items-center justify-center relative overflow-hidden bg-[#F8FAFC] text-center scroll-mt-16"
    >
      {/* Background Perspective Grid / Diagonal Rays */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="100%" x2="50%" y2="50%" stroke="#0070F3" strokeWidth="0.8" opacity="0.18" />
          <line x1="100%" y1="100%" x2="50%" y2="50%" stroke="#0070F3" strokeWidth="0.8" opacity="0.18" />
          <polygon points="35%,100% 65%,100% 50%,50%" fill="rgba(0, 112, 243, 0.03)" />
        </svg>
      </motion.div>

      {/* Main Centered Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center">
        {/* Beat 1: Top bar accent line */}
        <motion.div
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="w-24 h-[3px] bg-gradient-to-r from-amber-400 via-[#0070F3] to-cyan-400 rounded-full mb-6 sm:mb-8"
        />

        {/* Beat 2: SYED MEHABOOB Masked Word Reveal */}
        <h1 className="font-outfit text-[clamp(2.35rem,9.5vw,5.25rem)] font-black tracking-[0.08em] sm:tracking-[0.14em] uppercase leading-[1.02]">
          <span className="block">
            <MaskedWord delay={0.25} reduced={prefersReduced} className="text-[#0F172A]">
              SYED
            </MaskedWord>
          </span>
          <span className="block">
            <MaskedWord
              delay={0.55}
              reduced={prefersReduced}
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#0070F3] to-[#0EA5E9] pb-2"
            >
              MEHABOOB
            </MaskedWord>
          </span>
        </h1>

        {/* Beat 3 & 4: Word-by-Word Role & Location Reveal */}
        <div className="mt-4 sm:mt-5 space-y-2.5">
          <p className="font-outfit text-xs sm:text-base lg:text-lg font-bold tracking-[0.1em] sm:tracking-[0.18em] text-[#0070F3] uppercase flex items-center justify-center gap-x-2 gap-y-1 flex-wrap">
            {rolePrimaryWords.map((word, idx) => (
              <MaskedWord key={word} delay={0.95 + idx * 0.15} reduced={prefersReduced}>
                {word}
              </MaskedWord>
            ))}

            <motion.span
              initial={prefersReduced ? false : { opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ duration: 0.45, delay: 1.45, ease: EASE }}
              className="text-slate-300 hidden sm:inline"
            >
              |
            </motion.span>

            {roleSecondaryWords.map((word, idx) => (
              <MaskedWord key={word} delay={1.58 + idx * 0.15} reduced={prefersReduced}>
                {word}
              </MaskedWord>
            ))}
          </p>

          <p className="font-mono-code text-xs text-slate-600 tracking-[0.16em] sm:tracking-[0.22em] uppercase flex items-center justify-center gap-x-2 flex-wrap">
            {locationTokens.map((token, idx) => (
              <MaskedWord key={`${token}-${idx}`} delay={2.0 + idx * 0.1} reduced={prefersReduced}>
                {token}
              </MaskedWord>
            ))}
          </p>
        </div>

        {/* Beat 5: Staggered CTA Buttons */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.6, ease: EASE }}
          className="mt-10 sm:mt-12 lg:mt-14 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.a
            href="#contact"
            onClick={e => scrollToSection(e, '#contact')}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="btn-primary-blue py-2 px-4 text-xs justify-center"
          >
            <span>Connect With Me</span>
          </motion.a>
          <motion.a
            href="#experience"
            onClick={e => scrollToSection(e, '#experience')}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="btn-secondary-white py-2 px-4 text-xs justify-center"
          >
            <span>View Experience</span>
          </motion.a>
          <motion.button
            type="button"
            onClick={onOpenResume}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="btn-secondary-white py-2 px-4 text-xs justify-center"
          >
            <span>Download Resume</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
