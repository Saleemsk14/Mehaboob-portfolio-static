import { useEffect, useRef } from 'react'

/**
 * GlobalEffects — Fixed ambient starfield canvas.
 * Renders 180 slow-drifting stars + occasional shooting stars.
 * Sits behind all content at z-index 0.
 * Performance: requestAnimationFrame, no heavy ops.
 */
export default function GlobalEffects() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animId
    let w = window.innerWidth
    let h = window.innerHeight

    // ── Resize ────────────────────────────────────────────────
    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width  = w
      canvas.height = h
    }
    resize()
    window.addEventListener('resize', resize)

    // ── Stars ──────────────────────────────────────────────────
    const STAR_COUNT = 200
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x:       Math.random() * w,
      y:       Math.random() * h,
      r:       Math.random() * 1.4 + 0.2,
      opacity: Math.random() * 0.6 + 0.1,
      speed:   Math.random() * 0.12 + 0.02,
      drift:   (Math.random() - 0.5) * 0.06,
      twinkleSpeed: Math.random() * 0.008 + 0.002,
      twinklePhase: Math.random() * Math.PI * 2,
    }))

    // ── Shooting star state ────────────────────────────────────
    let shooter = null
    let shooterTimer = 0
    const SHOOTER_INTERVAL = 380 // ~6 seconds at 60fps

    const spawnShooter = () => {
      const side = Math.random() > 0.5 ? 'top' : 'left'
      shooter = {
        x:     side === 'top' ? Math.random() * w : 0,
        y:     side === 'top' ? 0 : Math.random() * h * 0.5,
        vx:    side === 'top' ? 2 + Math.random() * 3 : 3 + Math.random() * 4,
        vy:    side === 'top' ? 1.5 + Math.random() * 2 : 0.8 + Math.random() * 1.5,
        life:  1,
        decay: 0.018 + Math.random() * 0.012,
        length: 80 + Math.random() * 80,
      }
    }

    // ── Render loop ────────────────────────────────────────────
    let frame = 0
    const draw = () => {
      frame++
      ctx.clearRect(0, 0, w, h)

      // Stars
      stars.forEach(s => {
        s.y += s.speed
        s.x += s.drift
        if (s.y > h) { s.y = -2; s.x = Math.random() * w }
        if (s.x > w)  s.x = 0
        if (s.x < 0)  s.x = w

        const twinkle = Math.sin(frame * s.twinkleSpeed + s.twinklePhase) * 0.3
        const alpha = Math.max(0, Math.min(1, s.opacity + twinkle))

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 220, 255, ${alpha})`
        ctx.fill()
      })

      // Shooting star
      shooterTimer++
      if (shooterTimer >= SHOOTER_INTERVAL) {
        shooterTimer = 0
        spawnShooter()
      }
      if (shooter) {
        const tail = {
          x: shooter.x - shooter.vx * (shooter.length / shooter.vx),
          y: shooter.y - shooter.vy * (shooter.length / shooter.vx),
        }
        const grad = ctx.createLinearGradient(tail.x, tail.y, shooter.x, shooter.y)
        grad.addColorStop(0, `rgba(255,255,255,0)`)
        grad.addColorStop(0.6, `rgba(200,220,255,${shooter.life * 0.35})`)
        grad.addColorStop(1,   `rgba(255,255,255,${shooter.life * 0.9})`)

        ctx.beginPath()
        ctx.moveTo(tail.x, tail.y)
        ctx.lineTo(shooter.x, shooter.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Head glow
        ctx.beginPath()
        ctx.arc(shooter.x, shooter.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${shooter.life})`
        ctx.fill()

        shooter.x   += shooter.vx
        shooter.y   += shooter.vy
        shooter.life -= shooter.decay
        if (shooter.life <= 0 || shooter.x > w + 50 || shooter.y > h + 50) shooter = null
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0, mixBlendMode: 'screen', opacity: 0.85 }}
      aria-hidden="true"
    />
  )
}
