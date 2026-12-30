import { useEffect, useRef } from 'react'

export default function AmbientBackground({ rainEnabled = true, theme = 'night' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !rainEnabled) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const dropCount = Math.min(48, Math.max(18, Math.floor(width / 32)))
    const drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: 14 + Math.random() * 22,
      speed: 2.2 + Math.random() * 2.6,
      opacity: 0.12 + Math.random() * 0.22,
    }))

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)

    let rafId
    const strokeBase = theme === 'day' ? '105, 84, 70' : '220, 208, 232'

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 1
      ctx.lineCap = 'round'

      for (const drop of drops) {
        ctx.strokeStyle = `rgba(${strokeBase}, ${drop.opacity})`
        ctx.beginPath()
        ctx.moveTo(drop.x, drop.y)
        ctx.lineTo(drop.x - drop.length * 0.18, drop.y + drop.length)
        ctx.stroke()

        drop.x -= drop.speed * 0.18
        drop.y += drop.speed

        if (drop.y > height + 30 || drop.x < -30) {
          drop.x = Math.random() * (width + 120)
          drop.y = -20 - Math.random() * 120
        }
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
    }
  }, [rainEnabled, theme])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Warm ambient lamp glow */}
      <div
        className="lamp-breathe absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full blur-[110px]"
        style={{ background: 'var(--lamp-glow)' }}
      />
      <div
        className="absolute bottom-[-120px] left-[-120px] h-[360px] w-[360px] rounded-full blur-[120px]"
        style={{
          background:
            theme === 'day'
              ? 'rgba(76, 117, 99, 0.10)'
              : 'rgba(168, 199, 184, 0.08)',
        }}
      />

      {/* Lightweight rain canvas */}
      {rainEnabled && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-90"
        />
      )}

      {/* Subtle film grain */}
      <div className="film-grain absolute inset-0" />
    </div>
  )
}
