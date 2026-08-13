import { useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useEffect } from 'react'

// ── Shared Animation Variants ──────────────────────────────────────

export const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] }
  }),
}

export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: (d = 0) => ({
    opacity: 1,
    transition: { duration: 0.8, delay: d, ease: 'easeOut' }
  }),
}

export const slideLeft = {
  hidden: { opacity: 0, x: 50 },
  visible: (d = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] }
  }),
}

export const slideRight = {
  hidden: { opacity: 0, x: -50 },
  visible: (d = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] }
  }),
}

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.95 },
  visible: (d = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] }
  }),
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

// Configurable stagger container factory
export const makeStagger = (staggerChildren = 0.1, delayChildren = 0.2) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren }
  }
})

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
}

export const textReveal = {
  hidden: { opacity: 0, y: '100%' },
  visible: (d = 0) => ({
    opacity: 1,
    y: '0%',
    transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] }
  }),
}

export const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -5,
    scale: 1.01,
    transition: { duration: 0.3, ease: 'easeOut' }
  }
}

export const buttonHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.2, ease: 'easeOut' }
  },
  tap: { scale: 0.95 }
}

// ── Text Reveal Variants ────────────────────────────────────────────

// Classic mask/clip reveal — slides up from behind clip
export const maskTextVariant = {
  hidden: { opacity: 0, y: '100%' },
  visible: (i = 0) => ({
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.8,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

// Word-by-word reveal for headings
export const wordReveal = {
  hidden: { opacity: 0, y: 24, skewY: 4 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: {
      duration: 0.65,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

// Character-by-character reveal
export const charReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.04,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

// Underline/divider draw animation
export const underlineDraw = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: (d = 0) => ({
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.9,
      delay: d,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

// Route-line SVG path draw
export const routeLineDraw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (d = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 2.0, delay: d, ease: 'easeOut' },
      opacity:    { duration: 0.3, delay: d },
    },
  }),
}

// Floating loop animation (for hero image card)
export const floatVariant = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut',
    }
  }
}

// Shimmer sweep (for BCAS / achievement cards)
export const shimmerVariant = {
  animate: {
    translateX: ['-100%', '200%'],
    transition: {
      duration: 1.5,
      delay: 1.2,
      ease: 'easeInOut',
      repeatDelay: 5,
      repeat: Infinity,
    }
  }
}

// ── Magnetic Hook ──────────────────────────────────────────────────
export function useMagneticEffect(ref, pullStrength = 0.2) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 })
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 })

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Disable magnetic effect on touch devices (mobile)
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) return

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const distanceX = e.clientX - centerX
      const distanceY = e.clientY - centerY

      x.set(distanceX * pullStrength)
      y.set(distanceY * pullStrength)
    }

    const handleMouseLeave = () => {
      x.set(0)
      y.set(0)
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [ref, pullStrength, x, y])

  return { x: springX, y: springY }
}

// ── 3D Card Tilt Hook ────────────────────────────────────────────────
export function useTiltEffect(ref, maxTilt = 5) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 200, damping: 30 })
  const springY = useSpring(y, { stiffness: 200, damping: 30 })

  const rotateX = useTransform(springY, [-1, 1], [maxTilt, -maxTilt])
  const rotateY = useTransform(springX, [-1, 1], [-maxTilt, maxTilt])

  // Glow follows tilt direction
  const glowX = useTransform(springX, [-1, 1], ['0%', '100%'])
  const glowY = useTransform(springY, [-1, 1], ['0%', '100%'])

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Disable tilt on touch devices
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) return

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect()
      const normalizedX = (e.clientX - rect.left) / rect.width * 2 - 1
      const normalizedY = (e.clientY - rect.top) / rect.height * 2 - 1

      x.set(normalizedX)
      y.set(normalizedY)
    }

    const handleMouseLeave = () => {
      x.set(0)
      y.set(0)
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [ref, maxTilt, x, y])

  return { rotateX, rotateY, glowX, glowY }
}

// ── Reduced Motion Check ─────────────────────────────────────────────
export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
