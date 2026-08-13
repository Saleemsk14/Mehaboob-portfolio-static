import { useEffect, useRef } from 'react'
import { useInView, animate, motion } from 'framer-motion'

/**
 * AnimatedCounter — upgraded with smooth count-up using framer-motion animate.
 *
 * Props:
 *  value     — string or number (handles "70+", "Top 10%", "Active" etc.)
 *  delay     — animation start delay in seconds
 *  duration  — count-up duration in seconds (default 1.8)
 *  className — wrapper class
 *  style     — inline styles for the value element
 */
export default function AnimatedCounter({
  value,
  delay = 0,
  duration = 1.8,
  className = '',
  style = {},
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  const displayRef = useRef(null)

  // Parse numeric part from value like "70+", "12", "4+"
  const numericMatch = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/)
  const numericPart = numericMatch ? parseFloat(numericMatch[1]) : null
  const suffix = numericMatch ? numericMatch[2] : ''
  const isNumeric = numericPart !== null

  useEffect(() => {
    if (!inView || !isNumeric) return

    const timer = setTimeout(() => {
      const controls = animate(0, numericPart, {
        duration,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (v) => {
          if (displayRef.current) {
            displayRef.current.textContent = Math.round(v) + suffix
          }
        },
      })
      return () => controls.stop()
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [inView, numericPart, suffix, delay, duration, isNumeric])

  if (!isNumeric) {
    // Non-numeric values (e.g. "Top 10%", "Active") — just fade in
    return (
      <motion.span
        ref={ref}
        className={className}
        style={style}
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {value}
      </motion.span>
    )
  }

  return (
    <motion.span
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y: 8 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: delay * 0.5, ease: 'easeOut' }}
    >
      <span ref={displayRef}>0{suffix}</span>
    </motion.span>
  )
}
