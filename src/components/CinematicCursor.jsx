import { useEffect, useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

/**
 * CinematicCursor — Premium custom cursor for desktop.
 * Two parts:
 *   1. Small filled dot (follows mouse instantly)
 *   2. Large translucent ring (lags 150ms, morphs on hover)
 *
 * States:
 *   default  — white dot + translucent white ring
 *   link     — gold ring expands, dot scales up
 *   text     — ring shrinks to tight crosshair
 *   click    — ring pulses outward on mousedown
 *
 * Hidden on touch devices via CSS.
 */
export default function CinematicCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const [cursorType, setCursorType] = useState('default')
  const [clicking,   setClicking]   = useState(false)

  const springConfig = { stiffness: 160, damping: 22, mass: 0.5 }
  const ringX = useSpring(0, springConfig)
  const ringY = useSpring(0, springConfig)

  useEffect(() => {
    // Hide system cursor globally
    document.documentElement.style.cursor = 'none'

    let dotX = 0, dotY = 0

    const moveMouse = e => {
      dotX = e.clientX
      dotY = e.clientY

      // Instant dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`
      }

      // Lagged ring
      ringX.set(dotX)
      ringY.set(dotY)
    }

    const detectType = e => {
      const target = e.target
      const isLink    = target.closest('a, button, [role="button"], [data-cursor="link"]')
      const isText    = target.closest('p, h1, h2, h3, h4, h5, h6, span, label')
      const isDash    = target.closest('[data-cursor="dash"]')
      if (isDash)      setCursorType('dash')
      else if (isLink) setCursorType('link')
      else if (isText) setCursorType('text')
      else             setCursorType('default')
    }

    const onDown = () => setClicking(true)
    const onUp   = () => setClicking(false)

    window.addEventListener('mousemove', moveMouse, { passive: true })
    window.addEventListener('mouseover', detectType)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup',   onUp)

    return () => {
      document.documentElement.style.cursor = ''
      window.removeEventListener('mousemove', moveMouse)
      window.removeEventListener('mouseover', detectType)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup',   onUp)
    }
  }, [ringX, ringY])

  const ringSize = cursorType === 'link' ? 52 : cursorType === 'text' ? 16 : 38
  const ringBorder = cursorType === 'link'
    ? '1.5px solid rgba(245,158,11,0.85)'
    : cursorType === 'text'
      ? '1px solid rgba(255,255,255,0.5)'
      : '1px solid rgba(255,255,255,0.35)'
  const ringBg = cursorType === 'link'
    ? 'rgba(245,158,11,0.08)'
    : 'transparent'
  const dotSize = cursorType === 'link' ? 8 : cursorType === 'text' ? 3 : 5
  const dotColor = cursorType === 'link' ? '#F59E0B' : '#ffffff'

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[99999]"
      style={{ display: 'none' }}
      /* Hidden by default — shown only on non-touch via JS below */
    >
      {/* Instant dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width:  `${dotSize}px`,
          height: `${dotSize}px`,
          borderRadius: '50%',
          background: dotColor,
          boxShadow: cursorType === 'link' ? '0 0 8px rgba(245,158,11,0.8)' : '0 0 4px rgba(255,255,255,0.4)',
          zIndex: 99999,
          pointerEvents: 'none',
          transition: 'width 0.15s ease, height 0.15s ease, background 0.15s ease, box-shadow 0.15s ease',
          willChange: 'transform',
        }}
      />

      {/* Lagged ring */}
      <motion.div
        style={{
          position: 'fixed',
          top:  `-${ringSize / 2}px`,
          left: `-${ringSize / 2}px`,
          width:  `${ringSize}px`,
          height: `${ringSize}px`,
          borderRadius: '50%',
          border: ringBorder,
          background: ringBg,
          x: ringX,
          y: ringY,
          zIndex: 99998,
          pointerEvents: 'none',
          transition: 'width 0.25s ease, height 0.25s ease, border-color 0.2s ease, background 0.2s ease',
          scale: clicking ? 0.8 : 1,
        }}
        animate={{ scale: clicking ? 0.8 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  )
}
