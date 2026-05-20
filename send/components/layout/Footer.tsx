'use client'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ padding:'2rem 5%', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem', background:'var(--bg)', transition:'background .4s' }}>
      <svg width="90" height="22" viewBox="0 0 300 60" fill="none">
        <rect x="0" y="12" width="22" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".8"/>
        <rect x="0" y="20" width="15" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".55"/>
        <rect x="0" y="28" width="10" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".38"/>
        <path d="M30 8 L54 8 Q63 8 63 17 Q63 24 54 26 L38 28 Q29 30 29 38 Q29 46 38 48 L63 48"
          stroke="var(--blue)" strokeWidth="7" strokeLinecap="round" fill="none"/>
        <text x="72" y="48" fontFamily="Syne,sans-serif" fontWeight="800" fontSize="40"
          fill="var(--text-h)" letterSpacing="3">EDME</text>
      </svg>
      <ul style={{ display:'flex', gap:'2rem', listStyle:'none' }}>
        {[['#','Haqimizda'],['#','Xavfsizlik'],['#','Shartlar']].map(([href,l]) => (
          <li key={l}>
            <Link href={href} style={{ fontFamily:'Syne,sans-serif', fontSize:'.65rem', fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase', color:'var(--text-m)', textDecoration:'none', transition:'color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--blue)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-m)')}>
              {l}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/admin" style={{ fontFamily:'Syne,sans-serif', fontSize:'.65rem', fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase', color:'var(--sky)', textDecoration:'none' }}>
            Admin
          </Link>
        </li>
      </ul>
      <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.62rem', color:'var(--text-m)', transition:'color .4s' }}>© 2025 SEDME.</div>
    </footer>
  )
}
