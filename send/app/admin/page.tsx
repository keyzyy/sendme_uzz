'use client'
import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useTheme } from '@/lib/theme'

interface User {
  id: string; fullName: string; email: string; phone: string
  passport: string; role: 'sender'|'carrier'|'receiver'; createdAt: string
}

const ROLE_CFG = {
  sender:   { label:'Sender',   ico:'📦', color:'#4A90D9', bg:'rgba(74,144,217,.12)'  },
  carrier:  { label:'Carrier',  ico:'✈️', color:'#34D399', bg:'rgba(52,211,153,.12)'  },
  receiver: { label:'Receiver', ico:'📬', color:'#A78BFA', bg:'rgba(167,139,250,.12)' },
} as const

function SedmeLogo({ size = 100 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size*60/300)} viewBox="0 0 300 60" fill="none">
      <rect x="0" y="10" width="22" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".8"/>
      <rect x="0" y="18" width="15" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".55"/>
      <rect x="0" y="26" width="10" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".38"/>
      <path d="M30 8 L54 8 Q63 8 63 17 Q63 24 54 26 L38 28 Q29 30 29 38 Q29 46 38 48 L63 48"
        stroke="var(--blue)" strokeWidth="7" strokeLinecap="round" fill="none"/>
      <text x="72" y="48" fontFamily="Syne,sans-serif" fontWeight="800" fontSize="40"
        fill="var(--text-h)" letterSpacing="3">EDME</text>
    </svg>
  )
}

function StatCard({ value, label, color, icon }: { value: number|string; label: string; color: string; icon: string }) {
  return (
    <div style={{
      background:'var(--card)', border:'1px solid var(--border)',
      borderRadius:12, padding:'1.6rem 1.8rem',
      position:'relative', overflow:'hidden',
      transition:'all .3s',
    }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:color, borderRadius:'12px 12px 0 0' }}/>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'.8rem' }}>
        <span style={{ fontSize:24 }}>{icon}</span>
        <div style={{ width:36, height:36, borderRadius:8, background:color+'18', border:`1px solid ${color}30`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Syne,sans-serif', fontSize:'1rem', fontWeight:800, color }}>{typeof value === 'number' ? value : '—'}</div>
      </div>
      <div style={{ fontFamily:'Syne,sans-serif', fontSize:'2rem', fontWeight:800, color:'var(--text-h)', lineHeight:1 }}>{value}</div>
      <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.62rem', fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--text-m)', marginTop:'.35rem' }}>{label}</div>
    </div>
  )
}

function RoleBar({ role, count, total }: { role: string; count: number; total: number }) {
  const cfg = ROLE_CFG[role as keyof typeof ROLE_CFG]
  const pct = total > 0 ? Math.round(count / total * 100) : 0
  return (
    <div style={{ marginBottom:'1.2rem' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.5rem' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:16 }}>{cfg.ico}</span>
          <span style={{ fontFamily:'Syne,sans-serif', fontSize:'.82rem', fontWeight:600, color:'var(--text-h)' }}>{cfg.label}</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <span style={{ fontFamily:'Syne,sans-serif', fontSize:'.78rem', color:'var(--text-m)' }}>{count} ta</span>
          <span style={{ fontFamily:'Syne,sans-serif', fontSize:'.78rem', fontWeight:700, color:cfg.color }}>{pct}%</span>
        </div>
      </div>
      <div style={{ height:6, background:'var(--border)', borderRadius:3, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${pct}%`, background:cfg.color, borderRadius:3, transition:'width 1s ease' }}/>
      </div>
    </div>
  )
}

export default function AdminPage() {
  const { theme, toggle } = useTheme()
  const [authed, setAuthed] = useState(false)
  const [loginForm, setLoginForm] = useState({ l:'admin', p:'' })
  const [loginErr, setLoginErr] = useState('')
  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [tab, setTab] = useState<'dashboard'|'users'>('dashboard')
  const [selected, setSelected] = useState<User|null>(null)
  const isDark = theme === 'dark'

  useEffect(() => {
    if (sessionStorage.getItem('sm_admin') === '1') { setAuthed(true); load() }
  }, [])

  const load = () => {
    try { setUsers(JSON.parse(localStorage.getItem('sm_users') || '[]')) } catch {}
  }

  const doLogin = () => {
    if (loginForm.l === 'admin' && loginForm.p === 'admin123') {
      sessionStorage.setItem('sm_admin','1'); setAuthed(true); load()
    } else setLoginErr('Login yoki parol noto\'g\'ri')
  }

  const doLogout = () => { sessionStorage.removeItem('sm_admin'); setAuthed(false) }

  const deleteUser = (id: string) => {
    if (!confirm('O\'chirishni tasdiqlaysizmi?')) return
    const updated = users.filter(u => u.id !== id)
    setUsers(updated)
    localStorage.setItem('sm_users', JSON.stringify(updated))
    setSelected(null)
  }

  const filtered = useMemo(() => users.filter(u => {
    const mF = filter === 'all' || u.role === filter
    const q = search.toLowerCase()
    const mS = !q || u.fullName?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q) || u.id?.toLowerCase().includes(q)
    return mF && mS
  }), [users, filter, search])

  const today = users.filter(u => new Date(u.createdAt).toDateString() === new Date().toDateString()).length
  const week  = users.filter(u => Date.now() - new Date(u.createdAt).getTime() < 7*86400000).length

  /* ── LOGIN ── */
  if (!authed) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', transition:'background .4s', padding:'2rem' }}>
      <div style={{ width:380, background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'2.5rem', boxShadow:'0 24px 64px rgba(0,0,0,.12)' }}>
        {/* Top bar with theme toggle */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem' }}>
          <SedmeLogo size={90}/>
          <button onClick={toggle} style={{ width:34, height:34, borderRadius:'50%', border:'1px solid var(--border-b)', background:'var(--card)', cursor:'pointer', fontSize:15, display:'flex', alignItems:'center', justifyContent:'center' }}>
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>

        <div style={{ marginBottom:'2rem' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:'rgba(26,86,196,.1)', border:'1px solid rgba(26,86,196,.2)', borderRadius:50, fontFamily:'Syne,sans-serif', fontSize:'.62rem', fontWeight:700, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--blue)', padding:'.3rem .9rem', marginBottom:'1rem' }}>🔐 Admin Panel</div>
          <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'1.6rem', fontWeight:800, color:'var(--text-h)', marginBottom:'.4rem' }}>Xush kelibsiz</h2>
          <p style={{ fontSize:'.85rem', color:'var(--text-m)' }}>Kirish ma'lumotlarini kiriting</p>
        </div>

        {[['Login','admin',false],['Parol','••••••••',true]].map(([lbl,ph,isPass],i) => (
          <div key={lbl as string} style={{ marginBottom:'1rem' }}>
            <label style={{ display:'block', fontFamily:'Syne,sans-serif', fontSize:'.6rem', fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:'var(--text-m)', marginBottom:'.45rem' }}>{lbl}</label>
            <input
              type={isPass ? 'password' : 'text'}
              value={i===0 ? loginForm.l : loginForm.p}
              onChange={e => setLoginForm(f => i===0 ? {...f,l:e.target.value} : {...f,p:e.target.value})}
              onKeyDown={e => e.key==='Enter' && doLogin()}
              placeholder={ph as string}
              style={{ width:'100%', background:'var(--bg)', border:'1px solid var(--border)', borderRadius:8, color:'var(--text-h)', fontFamily:'Instrument Sans,sans-serif', fontSize:'.9rem', padding:'.85rem 1rem', outline:'none', transition:'border-color .2s' }}
              onFocus={e => e.currentTarget.style.borderColor='var(--blue)'}
              onBlur={e => e.currentTarget.style.borderColor='var(--border)'}
            />
          </div>
        ))}

        {loginErr && <div style={{ background:'rgba(196,81,74,.1)', border:'1px solid rgba(196,81,74,.3)', color:'#ef4444', fontSize:'.8rem', padding:'.75rem 1rem', borderRadius:8, marginBottom:'1rem', textAlign:'center' }}>{loginErr}</div>}

        <button onClick={doLogin} style={{ width:'100%', background:'var(--blue)', color:'#fff', border:'none', padding:'1rem', borderRadius:8, cursor:'pointer', fontFamily:'Syne,sans-serif', fontSize:'.75rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', transition:'all .2s', boxShadow:'0 6px 20px rgba(26,86,196,.35)' }}
          onMouseEnter={e=>(e.currentTarget.style.background='#2268D8')}
          onMouseLeave={e=>(e.currentTarget.style.background='var(--blue)')}>
          Kirish →
        </button>
        <div style={{ display:'flex', justifyContent:'center', marginTop:'1.2rem' }}>
          <Link href="/" style={{ fontFamily:'Syne,sans-serif', fontSize:'.65rem', color:'var(--text-m)', textDecoration:'none', letterSpacing:'.08em' }}>← Bosh sahifaga qaytish</Link>
        </div>
        <p style={{ textAlign:'center', marginTop:'.75rem', fontFamily:'monospace', fontSize:'.62rem', color:'var(--text-m)', opacity:.6 }}>admin / admin123</p>
      </div>
    </div>
  )

  /* ── DASHBOARD ── */
  const sideItems = [
    { id:'dashboard', ico:'📊', label:'Dashboard' },
    { id:'users',     ico:'👥', label:'Foydalanuvchilar' },
  ] as const

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', transition:'background .4s', display:'flex', flexDirection:'column' }}>

      {/* Top navbar */}
      <header style={{ background:'var(--card)', borderBottom:'1px solid var(--border)', padding:'.9rem 2rem', display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:100, transition:'background .4s' }}>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <SedmeLogo size={82}/>
          <div style={{ display:'inline-flex', alignItems:'center', gap:5, background:'rgba(26,86,196,.1)', border:'1px solid rgba(26,86,196,.2)', borderRadius:50, fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:'var(--blue)', padding:'2px 10px' }}>ADMIN</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          {/* Theme toggle */}
          <div style={{ display:'flex', background:'var(--bg)', border:'1px solid var(--border-b)', borderRadius:50, padding:3, gap:2 }}>
            {[['🌙','dark'],['☀️','light']].map(([ico,t]) => (
              <button key={t} onClick={() => theme!==t && toggle()} style={{ width:28, height:28, borderRadius:'50%', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, background: theme===t?'var(--blue)':'transparent', boxShadow: theme===t?'0 2px 8px rgba(26,86,196,.4)':'none', opacity: theme===t?1:.45, transition:'all .3s' }}>{ico}</button>
            ))}
          </div>
          <Link href="/" style={{ fontFamily:'Syne,sans-serif', fontSize:'.65rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color:'var(--text-m)', textDecoration:'none', transition:'color .2s' }}
            onMouseEnter={e=>(e.currentTarget.style.color='var(--blue)')}
            onMouseLeave={e=>(e.currentTarget.style.color='var(--text-m)')}>← Saytga</Link>
          <button onClick={doLogout} style={{ fontFamily:'Syne,sans-serif', fontSize:'.65rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', background:'none', border:'1px solid var(--border)', color:'var(--text-m)', padding:'.4rem 1rem', borderRadius:6, cursor:'pointer', transition:'all .25s' }}
            onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor='#ef4444';(e.currentTarget as HTMLElement).style.color='#ef4444'}}
            onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor='var(--border)';(e.currentTarget as HTMLElement).style.color='var(--text-m)'}}>Chiqish</button>
        </div>
      </header>

      <div style={{ display:'grid', gridTemplateColumns:'220px 1fr', flex:1, minHeight:0 }}>

        {/* Sidebar */}
        <aside style={{ background:'var(--card)', borderRight:'1px solid var(--border)', padding:'1.5rem 0', transition:'background .4s' }}>
          {sideItems.map(item => (
            <button key={item.id} onClick={() => setTab(item.id)} style={{
              display:'flex', alignItems:'center', gap:10, width:'100%',
              padding:'.85rem 1.8rem', background:'none', border:'none',
              borderLeft: tab===item.id?'3px solid var(--blue)':'3px solid transparent',
              cursor:'pointer', textAlign:'left', transition:'all .25s',
              background: tab===item.id ? 'rgba(26,86,196,.07)' : 'transparent',
            } as any}>
              <span style={{ fontSize:16 }}>{item.ico}</span>
              <span style={{ fontFamily:'Syne,sans-serif', fontSize:'.72rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color: tab===item.id?'var(--blue)':'var(--text-m)', transition:'color .25s' }}>{item.label}</span>
            </button>
          ))}

          {/* Sidebar stats */}
          <div style={{ margin:'2rem 1.2rem 0', padding:'1.2rem', background:'var(--bg)', border:'1px solid var(--border)', borderRadius:10 }}>
            <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:'var(--text-m)', marginBottom:'1rem' }}>Bugungi ko'rsatkich</div>
            {[['Yangi', today, 'var(--blue)'],['Jami', users.length, 'var(--blue)']].map(([l,v,c]) => (
              <div key={l as string} style={{ display:'flex', justifyContent:'space-between', padding:'.4rem 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:'.78rem', color:'var(--text-m)' }}>{l}</span>
                <span style={{ fontFamily:'Syne,sans-serif', fontSize:'.82rem', fontWeight:800, color:c as string }}>{v}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <main style={{ padding:'2.5rem', overflowY:'auto' }}>

          {/* DASHBOARD TAB */}
          {tab === 'dashboard' && (
            <div>
              <div style={{ marginBottom:'2rem' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, fontFamily:'Syne,sans-serif', fontSize:'.62rem', fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase', color:'var(--blue)', marginBottom:'.8rem' }}>
                  <span style={{ width:20, height:2, background:'var(--blue)', display:'inline-block' }}/>Dashboard
                </div>
                <h1 style={{ fontFamily:'Syne,sans-serif', fontSize:'1.8rem', fontWeight:800, color:'var(--text-h)', transition:'color .4s' }}>
                  Umumiy <em style={{ fontStyle:'italic', color:'var(--blue)', fontFamily:'Instrument Sans,sans-serif', fontWeight:400 }}>ko'rinish</em>
                </h1>
              </div>

              {/* Stat cards */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:'2.5rem' }}>
                <StatCard value={users.length} label="Jami foydalanuvchi" color="var(--blue)" icon="👥"/>
                <StatCard value={today}        label="Bugun qo'shildi"    color="#34D399"      icon="📈"/>
                <StatCard value={week}          label="Bu hafta"           color="#A78BFA"      icon="📅"/>
                <StatCard value={users.filter(u=>u.role==='sender').length}   label="Sender" color="#4A90D9" icon="📦"/>
              </div>

              {/* Role distribution */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
                <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:12, padding:'1.8rem' }}>
                  <h3 style={{ fontFamily:'Syne,sans-serif', fontSize:'1rem', fontWeight:700, color:'var(--text-h)', marginBottom:'1.5rem', transition:'color .4s' }}>Rollar taqsimoti</h3>
                  {(['sender','carrier','receiver'] as const).map(r => (
                    <RoleBar key={r} role={r} count={users.filter(u=>u.role===r).length} total={users.length}/>
                  ))}
                </div>

                <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:12, padding:'1.8rem' }}>
                  <h3 style={{ fontFamily:'Syne,sans-serif', fontSize:'1rem', fontWeight:700, color:'var(--text-h)', marginBottom:'1.5rem', transition:'color .4s' }}>So'nggi foydalanuvchilar</h3>
                  {users.slice(-5).reverse().map(u => {
                    const cfg = ROLE_CFG[u.role]
                    return (
                      <div key={u.id} onClick={() => {setSelected(u); setTab('users')}}
                        style={{ display:'flex', alignItems:'center', gap:10, padding:'.65rem 0', borderBottom:'1px solid var(--border)', cursor:'pointer', transition:'opacity .2s' }}
                        onMouseEnter={e=>(e.currentTarget.style.opacity='.7')}
                        onMouseLeave={e=>(e.currentTarget.style.opacity='1')}>
                        <div style={{ width:32, height:32, borderRadius:8, background:cfg.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, flexShrink:0 }}>{cfg.ico}</div>
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.8rem', fontWeight:600, color:'var(--text-h)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{u.fullName}</div>
                          <div style={{ fontSize:'.7rem', color:'var(--text-m)' }}>{u.email}</div>
                        </div>
                        <span style={{ fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', padding:'2px 8px', borderRadius:50, background:cfg.bg, color:cfg.color, flexShrink:0 }}>{cfg.label}</span>
                      </div>
                    )
                  })}
                  {users.length === 0 && <div style={{ textAlign:'center', padding:'2rem', color:'var(--text-m)', fontSize:'.85rem', fontStyle:'italic' }}>Hali foydalanuvchi yo'q</div>}
                </div>
              </div>
            </div>
          )}

          {/* USERS TAB */}
          {tab === 'users' && (
            <div>
              <div style={{ marginBottom:'2rem' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, fontFamily:'Syne,sans-serif', fontSize:'.62rem', fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase', color:'var(--blue)', marginBottom:'.8rem' }}>
                  <span style={{ width:20, height:2, background:'var(--blue)', display:'inline-block' }}/>Foydalanuvchilar
                </div>
                <h1 style={{ fontFamily:'Syne,sans-serif', fontSize:'1.8rem', fontWeight:800, color:'var(--text-h)', transition:'color .4s' }}>
                  Ro'yxat <em style={{ fontStyle:'italic', color:'var(--blue)', fontFamily:'Instrument Sans,sans-serif', fontWeight:400 }}>({users.length} ta)</em>
                </h1>
              </div>

              {/* Search + filter */}
              <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:12, padding:'1.2rem 1.5rem', marginBottom:16, display:'flex', alignItems:'center', gap:12, flexWrap:'wrap' }}>
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  Ism, email yoki ID bo'yicha qidirish..."
                  style={{ flex:1, minWidth:200, background:'var(--bg)', border:'1px solid var(--border)', borderRadius:8, color:'var(--text-h)', fontFamily:'Instrument Sans,sans-serif', fontSize:'.88rem', padding:'.65rem 1rem', outline:'none', transition:'border-color .2s' }}
                  onFocus={e=>e.currentTarget.style.borderColor='var(--blue)'}
                  onBlur={e=>e.currentTarget.style.borderColor='var(--border)'}/>
                <div style={{ display:'flex', gap:6 }}>
                  {['all','sender','carrier','receiver'].map(f => (
                    <button key={f} onClick={()=>setFilter(f)} style={{
                      fontFamily:'Syne,sans-serif', fontSize:'.62rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase',
                      padding:'.45rem .9rem', borderRadius:6, cursor:'pointer', border:'none', transition:'all .2s',
                      background: filter===f ? 'var(--blue)' : 'var(--bg)',
                      color: filter===f ? '#fff' : 'var(--text-m)',
                      boxShadow: filter===f ? '0 4px 14px rgba(26,86,196,.3)' : 'none',
                    }}>{f==='all'?'Barchasi':ROLE_CFG[f as keyof typeof ROLE_CFG].label}</button>
                  ))}
                </div>
              </div>

              {/* Table */}
              <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
                <div style={{ overflowX:'auto' }}>
                  <table style={{ width:'100%', borderCollapse:'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom:'1px solid var(--border)' }}>
                        {['SM-ID','Ism Familiya','Rol','Email','Telefon','Pasport','Sana',''].map(h => (
                          <th key={h} style={{ padding:'.9rem 1.2rem', textAlign:'left', fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:'var(--text-m)', whiteSpace:'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.length === 0 ? (
                        <tr><td colSpan={8} style={{ padding:'3rem', textAlign:'center', color:'var(--text-m)', fontSize:'.9rem', fontStyle:'italic' }}>
                          {search || filter!=='all' ? 'Natija topilmadi' : 'Hali foydalanuvchi yo\'q'}
                        </td></tr>
                      ) : filtered.map(u => {
                        const cfg = ROLE_CFG[u.role]
                        return (
                          <tr key={u.id} onClick={() => setSelected(u)} style={{ borderBottom:'1px solid var(--border)', cursor:'pointer', transition:'background .2s' }}
                            onMouseEnter={e=>(e.currentTarget.style.background='var(--bg)')}
                            onMouseLeave={e=>(e.currentTarget.style.background='transparent')}>
                            <td style={{ padding:'.85rem 1.2rem' }}>
                              <span style={{ fontFamily:'monospace', fontSize:'.72rem', color:'var(--blue)', background:'rgba(26,86,196,.08)', padding:'2px 8px', borderRadius:4 }}>{u.id}</span>
                            </td>
                            <td style={{ padding:'.85rem 1.2rem', fontFamily:'Syne,sans-serif', fontSize:'.82rem', fontWeight:600, color:'var(--text-h)', whiteSpace:'nowrap' }}>{u.fullName}</td>
                            <td style={{ padding:'.85rem 1.2rem' }}>
                              <span style={{ fontFamily:'Syne,sans-serif', fontSize:'.6rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', padding:'3px 10px', borderRadius:50, background:cfg.bg, color:cfg.color, whiteSpace:'nowrap' }}>
                                {cfg.ico} {cfg.label}
                              </span>
                            </td>
                            <td style={{ padding:'.85rem 1.2rem', fontSize:'.82rem', color:'var(--text-b)' }}>{u.email}</td>
                            <td style={{ padding:'.85rem 1.2rem', fontSize:'.82rem', color:'var(--text-b)', whiteSpace:'nowrap' }}>{u.phone}</td>
                            <td style={{ padding:'.85rem 1.2rem' }}>
                              <span style={{ fontFamily:'monospace', fontSize:'.72rem', color:'var(--text-m)' }}>{u.passport?.slice(0,2)}*******</span>
                            </td>
                            <td style={{ padding:'.85rem 1.2rem', fontSize:'.78rem', color:'var(--text-m)', whiteSpace:'nowrap' }}>{new Date(u.createdAt).toLocaleDateString('uz-UZ')}</td>
                            <td style={{ padding:'.85rem 1.2rem' }} onClick={e=>e.stopPropagation()}>
                              <button onClick={()=>deleteUser(u.id)} style={{ fontFamily:'Syne,sans-serif', fontSize:'.6rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', background:'none', border:'1px solid rgba(239,68,68,.25)', color:'rgba(239,68,68,.7)', padding:'3px 10px', borderRadius:5, cursor:'pointer', transition:'all .2s' }}
                                onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background='rgba(239,68,68,.08)';(e.currentTarget as HTMLElement).style.borderColor='#ef4444';(e.currentTarget as HTMLElement).style.color='#ef4444'}}
                                onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background='none';(e.currentTarget as HTMLElement).style.borderColor='rgba(239,68,68,.25)';(e.currentTarget as HTMLElement).style.color='rgba(239,68,68,.7)'}}>
                                O'chirish
                              </button>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* User detail modal */}
      {selected && (
        <div onClick={()=>setSelected(null)} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', backdropFilter:'blur(8px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:500, padding:'2rem' }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:16, padding:'2rem', width:'100%', maxWidth:420, boxShadow:'0 32px 80px rgba(0,0,0,.3)', position:'relative' }}>
            <button onClick={()=>setSelected(null)} style={{ position:'absolute', top:'1rem', right:'1rem', background:'var(--bg)', border:'1px solid var(--border)', color:'var(--text-m)', width:32, height:32, borderRadius:'50%', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14 }}>✕</button>

            {/* Avatar */}
            <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:'1.8rem' }}>
              <div style={{ width:52, height:52, borderRadius:12, background:ROLE_CFG[selected.role].bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, border:`1px solid ${ROLE_CFG[selected.role].color}30`, flexShrink:0 }}>
                {ROLE_CFG[selected.role].ico}
              </div>
              <div>
                <h3 style={{ fontFamily:'Syne,sans-serif', fontSize:'1.1rem', fontWeight:800, color:'var(--text-h)', transition:'color .4s' }}>{selected.fullName}</h3>
                <span style={{ fontFamily:'Syne,sans-serif', fontSize:'.6rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', padding:'2px 8px', borderRadius:50, background:ROLE_CFG[selected.role].bg, color:ROLE_CFG[selected.role].color }}>
                  {ROLE_CFG[selected.role].label}
                </span>
              </div>
            </div>

            {[
              ['SM-ID', selected.id, true],
              ['Email', selected.email, false],
              ['Telefon', selected.phone, false],
              ['Pasport', selected.passport?.slice(0,2)+'*******', true],
              ['Ro\'yxatdan', new Date(selected.createdAt).toLocaleString('uz-UZ'), false],
            ].map(([l,v,mono]) => (
              <div key={l as string} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'.65rem 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:'.78rem', color:'var(--text-m)' }}>{l}</span>
                <span style={{ fontFamily: mono?'monospace':'inherit', fontSize: mono?'.78rem':'.85rem', color:'var(--text-h)', fontWeight:500 }}>{v}</span>
              </div>
            ))}

            <button onClick={()=>deleteUser(selected.id)} style={{ width:'100%', marginTop:'1.5rem', padding:'.85rem', background:'rgba(239,68,68,.08)', border:'1px solid rgba(239,68,68,.25)', borderRadius:8, color:'#ef4444', cursor:'pointer', fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', transition:'all .2s' }}
              onMouseEnter={e=>(e.currentTarget.style.background='rgba(239,68,68,.15)')}
              onMouseLeave={e=>(e.currentTarget.style.background='rgba(239,68,68,.08)')}>
              🗑 Foydalanuvchini o'chirish
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
