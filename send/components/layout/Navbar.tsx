'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from '@/lib/theme'
import { useAuth } from '@/lib/auth'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const { user } = useAuth()
  const isDark = theme === 'dark'

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const logoColor = scrolled ? 'var(--text-h)' : (isDark ? '#FFFFFF' : 'var(--navy)')

  const Logo = () => (
    <Link href="/" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center' }}>
      <svg width="100" height="24" viewBox="0 0 300 60" fill="none">
        <rect x="0" y="10" width="22" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".8"/>
        <rect x="0" y="18" width="15" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".55"/>
        <rect x="0" y="26" width="10" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".38"/>
        <path d="M30 8 L54 8 Q63 8 63 17 Q63 24 54 26 L38 28 Q29 30 29 38 Q29 46 38 48 L63 48" stroke={logoColor} strokeWidth="7" strokeLinecap="round" fill="none" style={{ transition:'stroke .4s' }}/>
        <text x="72" y="48" fontFamily="Syne,sans-serif" fontWeight="800" fontSize="40" fill={logoColor} letterSpacing="3" style={{ transition:'fill .4s' }}>EDME</text>
      </svg>
    </Link>
  )

  const ThemeToggle = () => (
    <div style={{ display:'flex', background:scrolled?'var(--card)':'rgba(255,255,255,.08)', border:'1px solid var(--border-b)', borderRadius:50, padding:3, gap:2 }}>
      {[['🌙','dark'],['☀️','light']].map(([ico,t]) => (
        <button key={t} onClick={()=>theme!==t&&toggle()} style={{ width:26, height:26, borderRadius:'50%', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, background:theme===t?'var(--blue)':'transparent', opacity:theme===t?1:.4, transition:'all .3s' }}>{ico}</button>
      ))}
    </div>
  )

  return (
    <>
      <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:200, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'.9rem 5%', background:scrolled?'var(--nav-bg)':menuOpen?'var(--nav-bg)':'transparent', backdropFilter:scrolled||menuOpen?'blur(24px)':'none', borderBottom:`1px solid ${scrolled?'var(--nav-br)':'transparent'}`, transition:'all .4s' }}>
        <Logo/>

        {/* Desktop menu */}
        <div style={{ display:'flex', alignItems:'center', gap:'2rem' }} className="hidden md:flex">
          {[['#how','Jarayon'],['#pricing','Narxlar'],['#reviews','Mijozlar']].map(([href,label]) => (
            <a key={href} href={href} style={{ fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color:scrolled?'var(--text-b)':isDark?'rgba(255,255,255,.7)':'rgba(15,31,61,.7)', textDecoration:'none', transition:'color .2s' }}
              onMouseEnter={e=>(e.currentTarget.style.color='var(--sky)')}
              onMouseLeave={e=>(e.currentTarget.style.color=scrolled?'var(--text-b)':isDark?'rgba(255,255,255,.7)':'rgba(15,31,61,.7)')}>
              {label}
            </a>
          ))}
          <ThemeToggle/>
          <Link href={user?'/dashboard':'/auth/register'} style={{ fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:700, letterSpacing:'.09em', textTransform:'uppercase', color:'#fff', background:'var(--blue)', padding:'.5rem 1.3rem', borderRadius:5, textDecoration:'none', boxShadow:'0 4px 14px rgba(26,86,196,.35)', transition:'all .2s' }}>
            {user?'Profilim':'Boshlash →'}
          </Link>
        </div>

        {/* Mobile right */}
        <div style={{ display:'flex', alignItems:'center', gap:10 }} className="flex md:hidden">
          <ThemeToggle/>
          <button onClick={()=>setMenuOpen(!menuOpen)} style={{ background:'none', border:'none', cursor:'pointer', padding:4, color:scrolled||menuOpen||!isDark?'var(--navy)':'#fff', display:'flex', flexDirection:'column', gap:4 }}>
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div style={{ position:'fixed', top:60, left:0, right:0, zIndex:199, background:'var(--nav-bg)', backdropFilter:'blur(24px)', borderBottom:'1px solid var(--border)', padding:'1.2rem 5%', display:'flex', flexDirection:'column', gap:'0' }} className="md:hidden">
          {[['#how','Jarayon'],['#pricing','Narxlar'],['#reviews','Mijozlar']].map(([href,label]) => (
            <a key={href} href={href} onClick={()=>setMenuOpen(false)} style={{ fontFamily:'Syne,sans-serif', fontSize:'.8rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color:'var(--text-b)', textDecoration:'none', padding:'.9rem 0', borderBottom:'1px solid var(--border)', display:'block' }}>{label}</a>
          ))}
          <div style={{ paddingTop:'.9rem' }}>
            <Link href={user?'/dashboard':'/auth/register'} onClick={()=>setMenuOpen(false)} style={{ display:'block', textAlign:'center', fontFamily:'Syne,sans-serif', fontSize:'.78rem', fontWeight:700, letterSpacing:'.09em', textTransform:'uppercase', color:'#fff', background:'var(--blue)', padding:'.9rem', borderRadius:8, textDecoration:'none', boxShadow:'0 4px 14px rgba(26,86,196,.3)' }}>
              {user?'Profilim':'Boshlash →'}
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
