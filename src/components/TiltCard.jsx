import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useTiltEffect } from '../utils/animations'

/**
 * TiltCard — upgraded with real 3D perspective, directional glow, and mobile disable.
 *
 * Props:
 *  maxTilt   — maximum tilt degrees (default 5)
 *  className — wrapper class
 *  children  — card content
 */
export default function TiltCard({ children, maxTilt = 5, className = '' }) {
  const ref = useRef(null)
  const { rotateX, rotateY } = useTiltEffect(ref, maxTilt)

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
