'use client'
import { useAuth } from '@/lib/auth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

const ROLE_EMOJI: Record<string,string> = { sender:'📦', carrier:'✈️', receiver:'📬' }
const ROLE_UZ:    Record<string,string>  = { sender:'Sender — Yuboruvchi', carrier:'Carrier — Tashuvchi', receiver:'Receiver — Qabul qiluvchi' }

const card = (bg: string) => ({
  background: 'var(--ink2)', border: '1px solid rgba(240,237,230,.06)',
  borderRadius: 4, padding: '1.5rem', borderTop: `2px solid ${bg}`
})

export default function DashboardPage() {
  const { user, logout, loading } = useAuth()
  const router = useRouter()

  useEffect(() => { if (!loading && !user) router.push('/auth/login') }, [user, loading, router])
  if (loading || !user) return <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--ink)' }}><div style={{ width:32, height:32, border:'2px solid var(--sand)', borderTopColor:'transparent', borderRadius:'50%', animation:'spin 1s linear infinite' }}/></div>

  const copyId = () => {
    navigator.clipboard?.writeText(user.id || 'SM-' + user.email.substring(0,6).toUpperCase())
      .then(() => alert('ID nusxalandi!'))
      .catch(() => {})
  }

  const tgUrl = 'https://t.me/sendme_uz_bot'

  return (
    <div style={{ minHeight:'100vh', background:'var(--ink)' }}>
      {/* Header */}
      <header style={{ borderBottom:'1px solid rgba(240,237,230,.06)', padding:'1.25rem 2rem', display:'flex', alignItems:'center', justifyContent:'space-between', background:'var(--ink2)' }}>
        <Link href="/" className="font-display" style={{ fontSize:'1.4rem', fontWeight:600, color:'var(--sand)', textDecoration:'none' }}>
          Send<em style={{ fontStyle:'italic', fontWeight:300, color:'var(--mist)' }}>Me</em>
        </Link>
        <button onClick={logout} style={{ background:'none', border:'1px solid rgba(240,237,230,.1)', color:'rgba(240,237,230,.5)', fontFamily:'Space Mono', fontSize:'.65rem', letterSpacing:'.1em', textTransform:'uppercase', padding:'.45rem 1rem', borderRadius:2, cursor:'pointer' }}>
          Chiqish
        </button>
      </header>

      <main style={{ maxWidth:880, margin:'0 auto', padding:'3rem 2rem' }}>
        {/* Success banner */}
        <div style={{ background:'linear-gradient(135deg,rgba(107,143,113,.12),rgba(107,143,113,.04))', border:'1px solid rgba(107,143,113,.3)', borderRadius:4, padding:'2rem', marginBottom:'2.5rem', textAlign:'center' }}>
          <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>🎉</div>
          <h2 className="font-display" style={{ fontSize:'1.8rem', fontWeight:300, color:'var(--mist)', marginBottom:'.5rem' }}>
            Profil muvaffaqiyatli <em style={{ fontStyle:'italic', color:'var(--sage)' }}>yaratildi!</em>
          </h2>
          <p style={{ fontSize:'.9rem', color:'rgba(240,237,230,.55)', marginBottom:'1.5rem', lineHeight:1.7 }}>
            Siz SendMe platformasiga xush kelibsiz. Endi posilka buyurtma qilish uchun Telegram botimizga o'ting.
          </p>
          <a href={tgUrl} target="_blank" rel="noreferrer" style={{ display:'inline-flex', alignItems:'center', gap:10, background:'linear-gradient(135deg,#2AABEE,#1A96D5)', color:'#fff', fontFamily:'Space Mono', fontSize:'.75rem', letterSpacing:'.1em', textTransform:'uppercase', padding:'1rem 2rem', borderRadius:2, textDecoration:'none', transition:'transform .2s, box-shadow .2s' }}
            onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.transform='translateY(-2px)';(e.currentTarget as HTMLElement).style.boxShadow='0 12px 30px rgba(42,171,238,.25)'}}
            onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.transform='';(e.currentTarget as HTMLElement).style.boxShadow=''}}>
            <span style={{ fontSize:'1.2rem' }}>✈️</span> Telegram botga o'tish
          </a>
        </div>

        {/* Profile header */}
        <div style={{ display:'flex', alignItems:'center', gap:'2rem', marginBottom:'2rem', paddingBottom:'2rem', borderBottom:'1px solid rgba(240,237,230,.06)' }}>
          <div style={{ width:80, height:80, borderRadius:4, background:'linear-gradient(135deg,var(--slate),var(--ink2))', border:'1px solid rgba(201,185,154,.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem', flexShrink:0 }}>
            {ROLE_EMOJI[user.role] || '👤'}
          </div>
          <div>
            <h1 className="font-display" style={{ fontSize:'2rem', fontWeight:300, color:'var(--mist)' }}>
              {user.name.split(' ')[0]} <em style={{ fontStyle:'italic', color:'var(--sand)' }}>{user.name.split(' ').slice(1).join(' ')}</em>
            </h1>
            <p className="font-mono" style={{ fontSize:'.72rem', letterSpacing:'.15em', textTransform:'uppercase', color:'var(--sand2)', margin:'.4rem 0' }}>
              {ROLE_EMOJI[user.role]} {ROLE_UZ[user.role] || user.role}
            </p>
            <button onClick={copyId} style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(201,185,154,.08)', border:'1px solid rgba(201,185,154,.2)', borderRadius:2, padding:'.4rem 1rem', fontFamily:'Space Mono', fontSize:'.82rem', color:'var(--sand)', cursor:'pointer', transition:'background .25s' }}
              onMouseEnter={e=>(e.currentTarget.style.background='rgba(201,185,154,.14)')}
              onMouseLeave={e=>(e.currentTarget.style.background='rgba(201,185,154,.08)')}>
              🪪 SM-{user.id?.toString().slice(-6).toUpperCase() || '000000'} · Nusxalash
            </button>
          </div>
        </div>

        {/* Info grid */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:'2rem' }}>
          {[
            ['Email', user.email, false, 'var(--sky)'],
            ['Telefon', user.phone || '—', false, 'var(--sage)'],
            ['Pasport', (user as any).passport ? (user as any).passport.substring(0,2)+'*******' : '—', true, 'var(--copper)'],
            ['Rol', `${ROLE_EMOJI[user.role]} ${ROLE_UZ[user.role]}`, false, 'var(--sand)'],
            ['Reyting', '— ⭐', true, 'var(--sand)'],
            ['Ro\'yxatdan', new Date().toLocaleDateString(), false, 'var(--sage)'],
          ].map(([lbl, val, mono, color]) => (
            <div key={lbl as string} style={card(color as string)}>
              <div className="font-mono" style={{ fontSize:'.62rem', letterSpacing:'.15em', textTransform:'uppercase', color:'rgba(240,237,230,.35)', marginBottom:'.4rem' }}>{lbl}</div>
              <div className={mono ? 'font-mono' : ''} style={{ fontSize: mono ? '.85rem' : '.95rem', color:'var(--mist)', fontWeight:400 }}>{val}</div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap' }}>
          <a href={tgUrl} target="_blank" rel="noreferrer" style={{ display:'inline-flex', alignItems:'center', gap:10, background:'linear-gradient(135deg,#2AABEE,#1A96D5)', color:'#fff', fontFamily:'Space Mono', fontSize:'.75rem', letterSpacing:'.1em', textTransform:'uppercase', padding:'1rem 1.5rem', borderRadius:2, textDecoration:'none' }}>
            ✈️ Buyurtma berish (Telegram)
          </a>
          <Link href="/admin" style={{ display:'inline-flex', alignItems:'center', gap:8, border:'1px solid rgba(196,113,74,.3)', color:'var(--copper)', fontFamily:'Space Mono', fontSize:'.72rem', letterSpacing:'.1em', textTransform:'uppercase', padding:'1rem 1.5rem', borderRadius:2, textDecoration:'none' }}>
            🔐 Admin panel
          </Link>
        </div>
      </main>
    </div>
  )
}
