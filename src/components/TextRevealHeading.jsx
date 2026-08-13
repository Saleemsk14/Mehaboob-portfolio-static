import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { underlineDraw } from '../utils/animations'

/**
 * TextRevealHeading
 * Premium section heading with:
 *  - small label/tag above
 *  - bold main heading with accent word
 *  - animated underline that draws from center
 *  - word-level mask reveal
 *
 * Props:
 *  label     — small uppercase tag above heading
 *  title     — main heading text
 *  highlight — word(s) shown in gradient accent
 *  align     — 'center' (default) | 'left'
 *  delay     — animation delay offset
 */
export default function TextRevealHeading({
  label,
  title,
  highlight,
  align = 'center',
  delay = 0,
  className = '',
  subtitleContent = null,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  const isCenter = align === 'center'

  return (
    <div
      ref={ref}
      className={`relative z-10 ${isCenter ? 'text-center' : 'text-left'} mb-12 ${className}`}
    >
      {/* Label tag */}
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
          className={isCenter ? 'flex justify-center mb-3' : 'mb-3'}
        >
          <span className="section-badge">{label}</span>
        </motion.div>
      )}

      {/* Main heading — word-by-word reveal */}
      <div style={{ overflow: 'hidden', paddingBottom: '0.05em' }}>
        <motion.h2
          className="section-title"
          style={{ fontSize: 'clamp(1.85rem, 4.5vw, 3rem)' }}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: delay + 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}{' '}
          {highlight && (
            <span className="gradient-text">{highlight}</span>
          )}
        </motion.h2>
      </div>

      {/* Optional subtitle content */}
      {subtitleContent && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: delay + 0.22 }}
          className="mt-2"
        >
          {subtitleContent}
        </motion.div>
      )}

      {/* Animated underline — draws from center */}
      <motion.div
        variants={underlineDraw}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={delay + 0.2}
        style={{
          height: '2.5px',
          width: '56px',
          borderRadius: '2px',
          background: 'linear-gradient(to right, #2563EB, #06B6D4)',
          transformOrigin: 'center',
          ...(isCenter ? { margin: '14px auto 0' } : { margin: '14px 0 0' }),
        }}
      />
    </div>
  )
}
