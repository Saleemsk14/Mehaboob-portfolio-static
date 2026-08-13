import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * MagneticButton — Dark luxury version.
 * Primary: gold glow glass CTA
 * Outline: dark glass with white border
 */
export default function MagneticButton({ href, label, primary = false, icon, external = false }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const onMove = e => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left - rect.width  / 2
    const y = e.clientY - rect.top  - rect.height / 2
    setPos({ x: x * 0.35, y: y * 0.35 })
  }

  const onLeave = () => setPos({ x: 0, y: 0 })

  const tag = external ? 'a' : 'a'
  const aProps = external
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : {
        href,
        onClick: e => {
          e.preventDefault()
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
        },
      }

  return (
    <motion.a
      ref={ref}
      {...aProps}
      className={primary ? 'btn-primary' : 'btn-outline'}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 18, mass: 0.4 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.96 }}
    >
      {icon && icon}
      {label}
    </motion.a>
  )
}
