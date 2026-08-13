import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const underlineDraw = {
  hidden:  { scaleX: 0, opacity: 0 },
  visible: (delay = 0) => ({
    scaleX: 1, opacity: 1,
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

/**
 * SectionReveal — Dark-mode aware section wrapper.
 */
export default function SectionReveal({ children, className = '', id, delay = 0, style, threshold = '-10%' }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: threshold })

  return (
    <section id={id} ref={ref} className={`relative overflow-hidden ${className}`} style={style}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </section>
  )
}

/**
 * SectionHeader — Dark-mode, gold accent underline.
 */
export function SectionHeader({ badge, title, highlight, delay = 0, align = 'center', chapterLabel }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })
  const isCenter = align === 'center'

  return (
    <div ref={ref} className={`relative z-10 mb-14 ${isCenter ? 'text-center' : 'text-left'}`}>

      {/* Chapter label */}
      {chapterLabel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay }}
          className={`flex items-center gap-3 mb-4 ${isCenter ? 'justify-center' : ''}`}
        >
          <div style={{ height: '1px', width: '40px', background: 'linear-gradient(to right, transparent, rgba(245,158,11,0.4))' }} />
          <span className="mono-label" style={{ color: 'rgba(245,158,11,0.55)', letterSpacing: '0.22em' }}>{chapterLabel}</span>
        </motion.div>
      )}

      {/* Badge */}
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
          className={isCenter ? 'flex justify-center mb-4' : 'mb-4'}
        >
          <span className="section-badge">{badge}</span>
        </motion.div>
      )}

      {/* Title */}
      <div style={{ overflow: 'hidden', paddingBottom: '0.1em' }}>
        <motion.h2
          className="section-title"
          style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3rem)' }}
          initial={{ opacity: 0, y: 38 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: delay + 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}{title && highlight ? ' ' : ''}
          {highlight && <span className="gradient-text">{highlight}</span>}
        </motion.h2>
      </div>

      {/* Underline */}
      <motion.div
        variants={underlineDraw}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={delay + 0.22}
        style={{
          height: '2.5px',
          width: '56px',
          borderRadius: '2px',
          background: 'linear-gradient(to right, var(--gold), var(--blue))',
          transformOrigin: 'center',
          ...(isCenter ? { margin: '16px auto 0' } : { margin: '16px 0 0' }),
        }}
      />
    </div>
  )
}
