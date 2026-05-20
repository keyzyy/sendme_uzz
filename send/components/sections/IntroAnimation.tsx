'use client'
import { useEffect, useRef } from 'react'

export default function IntroAnimation() {
  const introRef = useRef<HTMLDivElement>(null)
  const planeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Hide intro after 4.8s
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
        position: 'fixed', inset: 0, zIndex: 1000,
        background: '#040C1A',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Sky gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(170deg, #030A14 0%, #071222 40%, #0C1C38 70%, #112244 100%)',
      }}/>

      {/* Stars */}
      {[
        [8,6],[22,12],[45,4],[68,9],[82,5],[30,22],
        [58,18],[90,20],[15,35],[76,30],[50,28],[38,15],
        [92,42],[5,50],[60,8],[75,16],[18,48],[85,38],
      ].map(([x,y],i) => (
        <div key={i} style={{
          position:'absolute', left:`${x}%`, top:`${y}%`,
          width: i%3===0?2:1.5, height: i%3===0?2:1.5,
          borderRadius:'50%', background:'#fff',
          opacity: 0.3+Math.random()*0.5,
        }}/>
      ))}

      {/* Moon */}
      <div style={{
        position:'absolute', top:'8%', right:'18%',
        width:36, height:36, borderRadius:'50%',
        background:'radial-gradient(circle at 35% 35%, #FFF8E7, #E8D5A3)',
        boxShadow:'0 0 24px rgba(232,213,163,.25)',
        opacity:0,
        animation:'introFadeIn 1.5s ease 0.2s forwards',
      }}/>

      {/* Horizon glow line */}
      <div style={{
        position:'absolute', bottom:'28%', left:0, right:0, height:1,
        background:'linear-gradient(90deg,transparent,rgba(74,144,217,.6) 30%,rgba(140,200,255,.9) 50%,rgba(74,144,217,.6) 70%,transparent)',
        opacity:0,
        animation:'introFadeIn 0.8s ease 0.5s forwards',
      }}/>

      {/* Ground fade */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0, height:'28%',
        background:'linear-gradient(180deg,rgba(4,12,26,0) 0%,rgba(3,8,18,.98) 100%)',
      }}/>

      {/* City — Toshkent left */}
      <svg style={{ position:'absolute', bottom:'29%', left:'4%', opacity:0, animation:'introFadeIn 1s ease 0.8s forwards' }}
        width="140" height="90" viewBox="0 0 140 90" fill="none">
        <rect x="10" y="48" width="9" height="42" fill="rgba(74,144,217,.15)"/>
        <rect x="23" y="30" width="11" height="60" fill="rgba(74,144,217,.2)"/>
        <rect x="38" y="40" width="8" height="50" fill="rgba(74,144,217,.12)"/>
        <rect x="50" y="22" width="13" height="68" fill="rgba(74,144,217,.22)"/>
        <rect x="67" y="35" width="9" height="55" fill="rgba(74,144,217,.15)"/>
        <rect x="80" y="14" width="7" height="76" fill="rgba(74,144,217,.1)"/>
        <polygon points="27,30 32,8 37,30" fill="rgba(74,144,217,.28)"/>
        <rect x="30" y="8" width="4" height="7" fill="rgba(74,144,217,.22)"/>
      </svg>

      {/* City — World right */}
      <svg style={{ position:'absolute', bottom:'29%', right:'3%', opacity:0, animation:'introFadeIn 1s ease 2s forwards' }}
        width="140" height="90" viewBox="0 0 140 90" fill="none">
        <rect x="5"   y="35" width="11" height="55" fill="rgba(255,255,255,.07)"/>
        <rect x="20"  y="18" width="9"  height="72" fill="rgba(255,255,255,.1)"/>
        <rect x="33"  y="6"  width="15" height="84" fill="rgba(255,255,255,.13)"/>
        <rect x="52"  y="24" width="9"  height="66" fill="rgba(255,255,255,.09)"/>
        <rect x="65"  y="40" width="11" height="50" fill="rgba(255,255,255,.08)"/>
        <rect x="80"  y="15" width="8"  height="75" fill="rgba(255,255,255,.1)"/>
        <rect x="92"  y="32" width="10" height="58" fill="rgba(255,255,255,.08)"/>
        <rect x="106" y="46" width="14" height="44" fill="rgba(255,255,255,.07)"/>
      </svg>

      {/* Labels */}
      <div style={{ position:'absolute', bottom:'22%', left:'6%', fontFamily:'monospace', fontSize:9, letterSpacing:'.25em', textTransform:'uppercase', color:'rgba(74,144,217,.55)', opacity:0, animation:'introFadeIn .7s ease 0.8s forwards' }}>
        Toshkent · O'zbekiston
      </div>
      <div style={{ position:'absolute', bottom:'22%', right:'4%', fontFamily:'monospace', fontSize:9, letterSpacing:'.25em', textTransform:'uppercase', color:'rgba(74,144,217,.6)', opacity:0, animation:'introFadeIn .7s ease 2s forwards' }}>
        Dunyo · World
      </div>

      {/* Route line */}
      <div style={{ position:'absolute', bottom:'29%', left:'18%', right:'18%', height:1, overflow:'hidden', opacity:0, animation:'introFadeIn .4s ease 1.3s forwards' }}>
        <div style={{ height:'100%', width:'0%', background:'linear-gradient(90deg,rgba(74,144,217,.7),rgba(160,210,255,.8))', animation:'introRouteGrow 2.2s ease 1.4s forwards' }}/>
      </div>

      {/* PLANE — pure CSS keyframe animation, no JS lag */}
      <div style={{
        position: 'absolute',
        bottom: '29%',
        left: 0,
        zIndex: 10,
        animation: 'introPlane 3.2s cubic-bezier(0.4,0,0.2,1) 1.2s forwards',
        opacity: 0,
      }}>
        {/* Engine glow trail */}
        <div style={{
          position:'absolute', right:'100%', top:'42%',
          width:0, height:2,
          background:'linear-gradient(90deg,transparent,rgba(100,180,255,.5))',
          borderRadius:2,
          animation:'introTrail 3.2s ease 1.2s forwards',
        }}/>

        {/* Plane SVG — realistic silhouette */}
        <svg width="90" height="48" viewBox="0 0 90 48" fill="none" style={{ filter:'drop-shadow(0 4px 16px rgba(74,144,217,.5))' }}>
          {/* Fuselage */}
          <ellipse cx="50" cy="22" rx="36" ry="7" fill="white" opacity=".96"/>
          {/* Nose cone */}
          <path d="M84 22 Q92 22 90 22" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".9"/>
          {/* Main wings */}
          <path d="M46 22 L32 4 L20 4 L34 22 L20 40 L32 40 Z" fill="rgba(255,255,255,.92)"/>
          {/* Tail fins */}
          <path d="M16 22 L8 10 L14 22 L8 34 Z" fill="rgba(255,255,255,.85)"/>
          <path d="M18 18 L14 8 L20 16 Z" fill="rgba(255,255,255,.8)"/>
          {/* Windows row */}
          <circle cx="62" cy="20" r="2" fill="rgba(74,144,217,.7)"/>
          <circle cx="67" cy="19.5" r="2" fill="rgba(74,144,217,.65)"/>
          <circle cx="72" cy="19" r="2" fill="rgba(74,144,217,.6)"/>
          <circle cx="77" cy="19" r="2" fill="rgba(74,144,217,.55)"/>
          {/* Engine pods */}
          <ellipse cx="38" cy="28" rx="8" ry="3.5" fill="rgba(220,235,255,.9)"/>
          <ellipse cx="38" cy="16" rx="8" ry="3.5" fill="rgba(220,235,255,.9)"/>
          {/* Engine glow */}
          <ellipse cx="30" cy="28" rx="3" ry="3" fill="rgba(100,180,255,.4)"/>
          <ellipse cx="30" cy="16" rx="3" ry="3" fill="rgba(100,180,255,.4)"/>
          {/* Nose light */}
          <ellipse cx="88" cy="22" rx="4" ry="2.5" fill="rgba(220,240,255,.5)"/>
        </svg>
      </div>

      {/* Brand */}
      <div style={{
        position:'absolute', bottom:'40%', left:'50%', transform:'translateX(-50%)',
        textAlign:'center', whiteSpace:'nowrap',
        opacity:0, animation:'introFadeIn 1.2s ease 1.7s forwards',
      }}>
        <svg width="240" height="52" viewBox="0 0 300 60" fill="none">
          <rect x="0" y="10" width="22" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".8"/>
          <rect x="0" y="18" width="15" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".55"/>
          <rect x="0" y="26" width="10" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".38"/>
          <path d="M30 8 L54 8 Q63 8 63 17 Q63 24 54 26 L38 28 Q29 30 29 38 Q29 46 38 48 L63 48"
            stroke="white" strokeWidth="7" strokeLinecap="round" fill="none"/>
          <text x="72" y="48" fontFamily="Syne,sans-serif" fontWeight="800" fontSize="40"
            fill="white" letterSpacing="3">EDME</text>
        </svg>
        <div style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'.4em', color:'rgba(255,255,255,.3)', textTransform:'uppercase', marginTop:12 }}>
          Diaspora Logistika Platformasi
        </div>
      </div>

      {/* CSS Keyframes via style tag */}
      <style>{`
        @keyframes introFadeIn {
          to { opacity: 1; }
        }
        @keyframes introRouteGrow {
          to { width: 100%; }
        }
        @keyframes introTrail {
          0%   { width: 0px; }
          60%  { width: 100px; }
          100% { width: 80px; }
        }
        @keyframes introPlane {
          0%   { left: -100px; bottom: 29%; opacity: 1; transform: rotate(-6deg) scale(0.85); }
          25%  { left: 20%;    bottom: 46%; opacity: 1; transform: rotate(-8deg) scale(1.05); }
          50%  { left: 46%;    bottom: 60%; opacity: 1; transform: rotate(0deg)  scale(1.12); }
          75%  { left: 72%;    bottom: 45%; opacity: 1; transform: rotate(7deg)  scale(1.05); }
          100% { left: 112%;   bottom: 29%; opacity: 0; transform: rotate(4deg)  scale(0.85); }
        }
      `}</style>
    </div>
  )
}
