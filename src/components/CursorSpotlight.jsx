import { useEffect, useRef } from 'react'

/**
 * CursorSpotlight — Dark-mode radial glow that follows the cursor.
 * Creates a subtle blue-tinted luminance reveal on the dark background.
 */
export default function CursorSpotlight() {
  const spotRef = useRef(null)

  useEffect(() => {
    const spot = spotRef.current
    if (!spot) return

    const onMove = e => {
      spot.style.left = `${e.clientX}px`
      spot.style.top  = `${e.clientY}px`
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div
      ref={spotRef}
      className="pointer-events-none fixed z-[1]"
      style={{
        width:  '480px',
        height: '480px',
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(59,130,246,0.04) 0%, rgba(245,158,11,0.015) 40%, transparent 70%)',
        filter: 'blur(2px)',
        transition: 'left 0.06s linear, top 0.06s linear',
        willChange: 'left, top',
      }}
      aria-hidden="true"
    />
  )
}
