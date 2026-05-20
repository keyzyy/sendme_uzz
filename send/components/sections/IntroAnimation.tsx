'use client'
import { useEffect, useRef } from 'react'

export default function IntroAnimation() {
  const introRef = useRef<HTMLDivElement>(null)
  const planeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hideTimer = setTimeout(() => {
      if (introRef.current) {
        introRef.current.style.opacity = '0'
        introRef.current.style.transform = 'scale(1.03)'
        introRef.current.style.transition = 'opacity 1s ease, transform 1s ease'
        setTimeout(() => {
          if (introRef.current) introRef.current.style.display = 'none'
        }, 1000)
      }
    }, 4800)

    return () => clearTimeout(hideTimer)
  }, [])

  return (
    <div
      ref={introRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: '#040C1A',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Sky gradient */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(170deg, #030A14 0%, #071222 40%, #0C1C38 70%, #112244 100%)',
      }} />

      {/* Stars */}
      {[
        [8,6],[22,12],[45,4],[68,9],[82,5],[30,22],
        [58,18],[90,20],[15,35],[76,30],[50,28],[38,15],
        [92,42],[5,50],[60,8],[75,16],[18,48],[85,38],
      ].map(([x,y],i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${x}%`,
            top: `${y}%`,
            width: i % 3 === 0 ? 2 : 1.5,
            height: i % 3 === 0 ? 2 : 1.5,
            borderRadius: '50%',
            background: '#fff',
            opacity: i % 3 === 0 ? 0.8 : i % 2 === 0 ? 0.5 : 0.3,
          }}
        />
      ))}

      {/* Moon */}
      <div style={{
        position: 'absolute',
        top: '8%',
        right: '18%',
        width: 36,
        height: 36,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 35%, #FFF8E7, #E8D5A3)',
        boxShadow: '0 0 24px rgba(232,213,163,.25)',
        opacity: 0,
        animation: 'introFadeIn 1.5s ease 0.2s forwards',
      }} />

      {/* Horizon glow line */}
      <div style={{
        position: 'absolute',
        bottom: '28%',
        left: 0,
        right: 0,
        height: 1,
        background: 'linear-gradient(90deg,transparent,rgba(74,144,217,.6) 30%,rgba(140,200,255,.9) 50%,rgba(74,144,217,.6) 70%,transparent)',
        opacity: 0,
        animation: 'introFadeIn 0.8s ease 0.5s forwards',
      }} />

      {/* Ground fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '28%',
        background: 'linear-gradient(180deg,rgba(4,12,26,0) 0%,rgba(3,8,18,.98) 100%)',
      }} />

      <style>{`
        @keyframes introFadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
