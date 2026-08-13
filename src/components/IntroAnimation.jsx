import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function IntroAnimation({ onComplete }) {
  const [phase, setPhase] = useState('revealing')

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 4500)
    return () => clearTimeout(timer)
  }, [onComplete])

  const handleSkip = () => {
    onComplete()
  }

  return (
    <motion.div
      className="fixed inset-0 overflow-hidden flex flex-col items-center justify-center bg-gradient-to-b from-[#E0F2FE] via-[#BAE6FD]/40 to-[#F0F9FF] text-center"
      style={{ zIndex: 9999 }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Perspective Grid / Diagonal Rays */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="100%" x2="50%" y2="50%" stroke="#0284C7" strokeWidth="0.8" opacity="0.4" />
          <line x1="100%" y1="100%" x2="50%" y2="50%" stroke="#0284C7" strokeWidth="0.8" opacity="0.4" />
          <polygon points="35%,100% 65%,100% 50%,50%" fill="rgba(2, 132, 199, 0.05)" />
        </svg>
      </div>

      {/* Main Content Reveal */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center">
        
        {/* Top bar accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          className="w-24 h-[3px] bg-gradient-to-r from-amber-400 via-blue-500 to-amber-400 rounded-full mb-8"
        />

        {/* SYED MEHABOOB Huge Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-1"
        >
          <h1 className="font-outfit text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-[0.18em] text-[#0F172A] uppercase leading-none">
            SYED
          </h1>
          <h1 className="font-outfit text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-[#0070F3] via-[#0284C7] to-[#00A3FF] uppercase leading-none pb-2">
            MEHABOOB
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 space-y-3"
        >
          <p className="font-outfit text-sm sm:text-base lg:text-lg font-bold tracking-[0.2em] text-[#0284C7] uppercase flex items-center justify-center gap-2 flex-wrap">
            <span>AVIATION SECURITY PROFESSIONAL</span>
            <span className="text-gray-300">|</span>
            <span>CYBERSECURITY LEARNER</span>
          </p>

          <p className="font-mono-code text-xs tracking-widest text-[#475569] uppercase">
            AVIATION SECURITY &nbsp;•&nbsp; COMPLIANCE &nbsp;•&nbsp; CYBERSECURITY LEARNING
          </p>

          <p className="font-mono-code text-xs text-[#64748B] tracking-[0.25em] uppercase pt-4">
            ✦ &nbsp; HYDERABAD, INDIA &nbsp; ✦
          </p>
        </motion.div>

      </div>

      {/* Skip Intro Button - Exact match to Image 1 */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        onClick={handleSkip}
        className="absolute bottom-8 right-8 font-mono-code text-xs font-semibold tracking-wider text-[#0F172A] bg-white border border-[#CBD5E1] px-5 py-2.5 rounded-full shadow-md hover:bg-slate-50 transition-all flex items-center gap-2 uppercase"
      >
        <span>SKIP INTRO</span>
        <span>→</span>
      </motion.button>
    </motion.div>
  )
}
