import { useMemo } from 'react'

type Particle = {
  left: string
  size: number
  delay: string
  duration: string
  opacity: number
}

function buildParticles(count: number): Particle[] {
  return Array.from({ length: count }, () => {
    const size = 3 + Math.random() * 7
    return {
      left: `${Math.random() * 100}%`,
      size,
      delay: `${Math.random() * 8}s`,
      duration: `${10 + Math.random() * 14}s`,
      opacity: 0.25 + Math.random() * 0.35,
    }
  })
}

export function FloatingParticles() {
  const particles = useMemo(() => buildParticles(64), [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[30] overflow-hidden">
      {particles.map((p, index) => (
        <span
          key={`particle-${index}`}
          className="particle-float absolute bottom-[-2rem] rounded-full bg-slate-300 dark:bg-slate-200"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  )
}
