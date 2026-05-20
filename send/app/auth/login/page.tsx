'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { useTheme } from '@/lib/theme'

function SedmeLogo() {
  return (
    <Link href="/" style={{ textDecoration:'none', display:'inline-flex' }}>
      <svg width="100" height="24" viewBox="0 0 300 60" fill="none">
        <rect x="0" y="10" width="22" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".8"/>
        <rect x="0" y="18" width="15" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".55"/>
        <rect x="0" y="26" width="10" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".38"/>
        <path d="M30 8 L54 8 Q63 8 63 17 Q63 24 54 26 L38 28 Q29 30 29 38 Q29 46 38 48 L63 48" stroke="var(--blue)" strokeWidth="7" strokeLinecap="round" fill="none"/>
        <text x="72" y="48" fontFamily="Syne,sans-serif" fontWeight="800" fontSize="40" fill="var(--text-h)" letterSpacing="3">EDME</text>
      </svg>
    </Link>
  )
}

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <div style={{ display:'flex', background:'var(--card)', border:'1px solid var(--border-b)', borderRadius:50, padding:3, gap:2 }}>
      {[['🌙','dark'],['☀️','light']].map(([ico,t]) => (
        <button key={t} onClick={()=>theme!==t&&toggle()} style={{ width:26, height:26, borderRadius:'50%', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, background:theme===t?'var(--blue)':'transparent', opacity:theme===t?1:.4, transition:'all .3s' }}>{ico}</button>
      ))}
    </div>
  )
}

function Field({ label, type='text', value, onChange, placeholder, error }: { label:string; type?:string; value:string; onChange:(v:string)=>void; placeholder:string; error?:string }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ marginBottom:'1rem' }}>
      <label style={{ display:'block', fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:error?'#ef4444':'var(--text-m)', marginBottom:'.4rem' }}>{label}</label>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
        style={{ width:'100%', background:'var(--bg)', borderRadius:8, color:'var(--text-h)', fontFamily:'Instrument Sans,sans-serif', fontSize:'.88rem', padding:'.8rem .9rem', outline:'none', border:`1.5px solid ${error?'#ef4444':focused?'var(--blue)':'var(--border)'}`, transition:'border-color .2s' }}/>
      {error && <p style={{ fontSize:'.68rem', color:'#ef4444', marginTop:'.3rem' }}>⚠ {error}</p>}
    </div>
  )
}

export default function LoginPage() {
  const { login } = useAuth()
  const { theme } = useTheme()
  const router = useRouter()
  const isDark = theme === 'dark'
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check(); window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const [form, setForm] = useState({ email:'', pass:'' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!form.email || !form.pass) { setError('Email va parolni kiriting'); return }
    setLoading(true); setError('')
    const res = await login(form.email, form.pass)
    setLoading(false)
    if (res.ok) router.push('/dashboard')
    else setError(res.error || "Email yoki parol noto'g'ri")
  }

  const formContent = (
    <div style={{ width:'100%', maxWidth: isMobile?'100%':380 }}>
      {isMobile && (
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'2rem' }}>
          <SedmeLogo/><ThemeToggle/>
        </div>
      )}
      <h1 style={{ fontFamily:'Syne,sans-serif', fontSize:isMobile?'1.5rem':'1.8rem', fontWeight:800, color:'var(--text-h)', marginBottom:'.3rem' }}>Kirish</h1>
      <p style={{ fontSize:'.82rem', color:'var(--text-m)', marginBottom:'1.8rem' }}>Hisobingizga kirish uchun ma'lumotlarni kiriting</p>

      {error && <div style={{ background:'rgba(239,68,68,.08)', border:'1px solid rgba(239,68,68,.25)', color:'#ef4444', fontSize:'.8rem', padding:'.75rem .9rem', borderRadius:8, marginBottom:'1rem' }}>⚠ {error}</div>}

      <Field label="Email manzil" type="email" value={form.email} onChange={v=>setForm(f=>({...f,email:v}))} placeholder="sizning@email.com"/>
      <Field label="Parol" type="password" value={form.pass} onChange={v=>setForm(f=>({...f,pass:v}))} placeholder="••••••••"/>

      <div style={{ textAlign:'right', marginBottom:'1.4rem', marginTop:'-.4rem' }}>
        <span style={{ fontSize:'.76rem', color:'var(--blue)', cursor:'pointer' }}>Parolni unutdingizmi?</span>
      </div>

      <button onClick={handleSubmit} disabled={loading} style={{ width:'100%', background:'var(--blue)', color:'#fff', border:'none', padding:'.95rem', borderRadius:8, cursor:loading?'not-allowed':'pointer', fontFamily:'Syne,sans-serif', fontSize:'.74rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', boxShadow:'0 6px 20px rgba(26,86,196,.35)', display:'flex', alignItems:'center', justifyContent:'center', gap:8, opacity:loading?.8:1, marginBottom:'1.2rem' }}>
        {loading ? <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ animation:'spin 1s linear infinite' }}><circle cx="12" cy="12" r="10" stroke="#fff" strokeWidth="3" opacity=".25"/><path d="M4 12a8 8 0 018-8" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></svg>Tekshirilmoqda...</> : 'Kirish →'}
      </button>

      <p style={{ textAlign:'center', fontSize:'.82rem', color:'var(--text-m)' }}>
        Hisobingiz yo'qmi? <Link href="/auth/register" style={{ color:'var(--blue)', textDecoration:'none', fontWeight:600 }}>Ro'yxatdan o'ting</Link>
      </p>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  if (isMobile) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', transition:'background .4s' }}>
      <div style={{ position:'sticky', top:0, zIndex:50, background:'var(--bg)', borderBottom:'1px solid var(--border)', padding:'.9rem 1.2rem', display:'flex', alignItems:'center', justifyContent:'space-between', backdropFilter:'blur(12px)' }}>
        <SedmeLogo/><ThemeToggle/>
      </div>
      <div style={{ padding:'1.5rem 1.2rem 3rem' }}>{formContent}</div>
    </div>
  )

  return (
    <div style={{ minHeight:'100vh', display:'grid', gridTemplateColumns:'1fr 1fr', background:'var(--bg)', transition:'background .4s' }}>
      {/* Left */}
      <div style={{ background:isDark?'linear-gradient(150deg,#0A1628 0%,#0F1F3D 50%,#142848 100%)':'linear-gradient(150deg,#EBF2FF 0%,#DDE9FF 50%,#D0E1FF 100%)', borderRight:'1px solid var(--border)', padding:'3rem 3.5rem', display:'flex', flexDirection:'column', justifyContent:'space-between', position:'relative', overflow:'hidden', transition:'background .4s' }}>
        <div style={{ position:'absolute', top:-100, right:-100, width:280, height:280, borderRadius:'50%', border:'1px solid rgba(26,86,196,.12)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:-80, left:-80, width:240, height:240, borderRadius:'50%', border:'1px solid rgba(26,86,196,.08)', pointerEvents:'none' }}/>
        <SedmeLogo/>
        <div style={{ position:'relative', zIndex:1 }}>
          <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'1.9rem', fontWeight:800, lineHeight:1.2, color:'var(--text-h)', marginBottom:'.9rem' }}>
            Qaytib kelganingizdan<br/>
            <em style={{ fontStyle:'italic', color:'var(--blue)', fontFamily:'Instrument Sans,sans-serif', fontWeight:400 }}>xursandmiz</em>
          </h2>
          <p style={{ fontSize:'.85rem', color:'var(--text-b)', marginBottom:'2rem', lineHeight:1.7 }}>Hisobingizga kirib, posilkalaringizni kuzating.</p>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            {[['12K+','Yetkazish'],['40+','Mamlakat'],['4.9★','Reyting'],['5x','DHL arzon']].map(([n,l]) => (
              <div key={l} style={{ background:isDark?'rgba(255,255,255,.05)':'rgba(255,255,255,.7)', border:'1px solid var(--border-b)', borderRadius:10, padding:'.9rem', transition:'background .4s' }}>
                <div style={{ fontFamily:'Syne,sans-serif', fontSize:'1.3rem', fontWeight:800, color:'var(--blue)' }}>{n}</div>
                <div style={{ fontSize:'.7rem', color:'var(--text-m)', marginTop:'.15rem' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.58rem', color:'var(--text-m)' }}>© 2025 SEDME</div>
      </div>
      {/* Right */}
      <div style={{ padding:'3rem 3.5rem', display:'flex', flexDirection:'column', overflowY:'auto' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2.5rem' }}>
          <Link href="/" style={{ fontFamily:'Syne,sans-serif', fontSize:'.66rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color:'var(--text-m)', textDecoration:'none' }}
            onMouseEnter={e=>(e.currentTarget.style.color='var(--blue)')}
            onMouseLeave={e=>(e.currentTarget.style.color='var(--text-m)')}>← Bosh sahifa</Link>
          <ThemeToggle/>
        </div>
        <div style={{ margin:'auto 0' }}>{formContent}</div>
      </div>
    </div>
  )
}
