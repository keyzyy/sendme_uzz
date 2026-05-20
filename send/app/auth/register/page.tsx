'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { useTheme } from '@/lib/theme'

type Role = 'sender' | 'carrier' | 'receiver'

const ROLES: { val: Role; ico: string; title: string; desc: string; color: string; bg: string }[] = [
  { val:'sender',   ico:'📦', title:'Sender',   desc:'Chet eldan posilka yuboraman',      color:'#4A90D9', bg:'rgba(74,144,217,.1)'  },
  { val:'carrier',  ico:'✈️', title:'Carrier',  desc:"O'zbekistonga qaytaman, tashiyman", color:'#34D399', bg:'rgba(52,211,153,.1)'  },
  { val:'receiver', ico:'📬', title:'Receiver', desc:'Menga posilka keladi',              color:'#A78BFA', bg:'rgba(167,139,250,.1)' },
]

function SedmeLogo() {
  return (
    <Link href="/" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center' }}>
      <svg width="100" height="24" viewBox="0 0 300 60" fill="none">
        <rect x="0" y="10" width="22" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".8"/>
        <rect x="0" y="18" width="15" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".55"/>
        <rect x="0" y="26" width="10" height="3.5" rx="1.75" fill="#6B7A8D" opacity=".38"/>
        <path d="M30 8 L54 8 Q63 8 63 17 Q63 24 54 26 L38 28 Q29 30 29 38 Q29 46 38 48 L63 48"
          stroke="var(--blue)" strokeWidth="7" strokeLinecap="round" fill="none"/>
        <text x="72" y="48" fontFamily="Syne,sans-serif" fontWeight="800" fontSize="40"
          fill="var(--text-h)" letterSpacing="3">EDME</text>
      </svg>
    </Link>
  )
}

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <div style={{ display:'flex', background:'var(--card)', border:'1px solid var(--border-b)', borderRadius:50, padding:3, gap:2 }}>
      {[['🌙','dark'],['☀️','light']].map(([ico,t]) => (
        <button key={t} onClick={() => theme!==t && toggle()} style={{ width:26, height:26, borderRadius:'50%', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, background:theme===t?'var(--blue)':'transparent', opacity:theme===t?1:.4, transition:'all .3s' }}>{ico}</button>
      ))}
    </div>
  )
}

function Field({ label, id, type='text', value, onChange, placeholder, error, hint, mono=false, maxLength }: {
  label:string; id:string; type?:string; value:string; onChange:(v:string)=>void;
  placeholder:string; error?:string; hint?:string; mono?:boolean; maxLength?:number;
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ marginBottom:'1rem' }}>
      <label style={{ display:'block', fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:error?'#ef4444':'var(--text-m)', marginBottom:'.4rem' }}>{label}</label>
      <input type={type} value={value} maxLength={maxLength} placeholder={placeholder}
        onChange={e => { let v=e.target.value; if(id==='passport') v=v.toUpperCase().replace(/[^A-Z0-9]/g,''); onChange(v) }}
        onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
        style={{ width:'100%', background:'var(--bg)', borderRadius:8, color:'var(--text-h)', fontFamily:mono?'monospace':'Instrument Sans,sans-serif', fontSize:'.88rem', padding:'.8rem .9rem', outline:'none', border:`1.5px solid ${error?'#ef4444':focused?'var(--blue)':'var(--border)'}`, transition:'border-color .2s', letterSpacing:mono?'.08em':'normal', textTransform:mono?'uppercase':'none' }}/>
      {hint && !error && <p style={{ fontSize:'.68rem', color:'var(--text-m)', marginTop:'.3rem' }}>{hint}</p>}
      {error && <p style={{ fontSize:'.68rem', color:'#ef4444', marginTop:'.3rem' }}>⚠ {error}</p>}
    </div>
  )
}

function StepBar({ step }: { step: number }) {
  const labels = ['Rol', "Ma'lumot", 'Xavfsizlik']
  return (
    <div style={{ display:'flex', alignItems:'center', marginBottom:'1.8rem' }}>
      {[1,2,3].map((n,i) => {
        const done=step>n, active=step===n
        return (
          <div key={n} style={{ display:'flex', alignItems:'center', flex:i<2?1:'none' }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, flexShrink:0 }}>
              <div style={{ width:28, height:28, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Syne,sans-serif', fontSize:done?13:11, fontWeight:700, border:`2px solid ${active?'var(--blue)':done?'#34D399':'var(--border)'}`, background:active?'var(--blue)':done?'#34D399':'transparent', color:active||done?'#fff':'var(--text-m)', transition:'all .3s', flexShrink:0 }}>{done?'✓':n}</div>
              <span style={{ fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase', color:active?'var(--blue)':done?'#34D399':'var(--text-m)', whiteSpace:'nowrap', transition:'color .3s' }}>{labels[i]}</span>
            </div>
            {i<2 && <div style={{ flex:1, height:2, margin:'0 8px', background:done?'#34D399':'var(--border)', borderRadius:1, transition:'background .3s' }}/>}
          </div>
        )
      })}
    </div>
  )
}

export default function RegisterPage() {
  const { register } = useAuth()
  const { theme } = useTheme()
  const router = useRouter()
  const isDark = theme === 'dark'
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const [step, setStep] = useState(1)
  const [role, setRole] = useState<Role>('sender')
  const [form, setForm] = useState({ fname:'', lname:'', email:'', phone:'', passport:'', pass:'', pass2:'' })
  const [errors, setErrors] = useState<Record<string,string>>({})
  const [loading, setLoading] = useState(false)

  const setF = (k:string) => (v:string) => { setForm(f=>({...f,[k]:v})); setErrors(e=>{const c={...e};delete c[k];return c}) }

  const validate2 = () => {
    const e: Record<string,string> = {}
    if (!form.fname.trim()) e.fname = 'Ismingizni kiriting'
    if (!form.lname.trim()) e.lname = 'Familiyangizni kiriting'
    if (!form.email.includes('@')) e.email = "To'g'ri email kiriting"
    if (!form.phone.startsWith('+') || form.phone.length < 9) e.phone = '+ bilan boshlang'
    setErrors(e); return Object.keys(e).length === 0
  }

  const validate3 = () => {
    const e: Record<string,string> = {}
    if (!/^[A-Z]{2}\d{7}$/.test(form.passport)) e.passport = 'Format: AA1234567'
    if (form.pass.length < 6) e.pass = 'Kamida 6 ta belgi'
    if (form.pass !== form.pass2) e.pass2 = 'Parollar mos kelmaydi'
    setErrors(e); return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate3()) return
    setLoading(true)
    const res = await register({ name:`${form.fname.trim()} ${form.lname.trim()}`, email:form.email.trim(), phone:form.phone.trim(), password:form.pass, role })
    setLoading(false)
    if (res.ok) router.push('/dashboard')
    else setErrors({ submit: res.error || 'Xatolik yuz berdi' })
  }

  const formPanel = (
    <div style={{ width:'100%', maxWidth: isMobile?'100%':420 }}>
      {/* Mobile header */}
      {isMobile && (
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1.8rem' }}>
          <SedmeLogo/>
          <ThemeToggle/>
        </div>
      )}

      <h1 style={{ fontFamily:'Syne,sans-serif', fontSize: isMobile?'1.5rem':'1.8rem', fontWeight:800, color:'var(--text-h)', marginBottom:'.3rem', transition:'color .4s' }}>
        Xush kelibsiz
      </h1>
      <p style={{ fontSize:'.82rem', color:'var(--text-m)', marginBottom:'1.6rem', transition:'color .4s' }}>
        Bepul ro'yxatdan o'ting · <span style={{ color:'var(--blue)', fontWeight:600 }}>50% chegirma</span>
      </p>

      <StepBar step={step}/>

      {errors.submit && (
        <div style={{ background:'rgba(239,68,68,.08)', border:'1px solid rgba(239,68,68,.25)', color:'#ef4444', fontSize:'.8rem', padding:'.8rem 1rem', borderRadius:8, marginBottom:'1rem', lineHeight:1.5 }}>
          ⚠ {errors.submit}
        </div>
      )}

      {/* STEP 1 */}
      {step === 1 && (
        <div>
          <p style={{ fontSize:'.82rem', color:'var(--text-b)', marginBottom:'1rem' }}>Siz kim sifatida foydalanasiz?</p>
          <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:'1.5rem' }}>
            {ROLES.map(r => (
              <button key={r.val} onClick={()=>setRole(r.val)} style={{ display:'flex', alignItems:'center', gap:12, padding:'.95rem 1.1rem', borderRadius:10, cursor:'pointer', textAlign:'left', background:role===r.val?r.bg:'var(--card)', border:`1.5px solid ${role===r.val?r.color:'var(--border)'}`, transition:'all .25s', width:'100%' }}>
                <span style={{ fontSize:'1.4rem', flexShrink:0 }}>{r.ico}</span>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.84rem', fontWeight:700, color:role===r.val?r.color:'var(--text-h)', transition:'color .25s' }}>{r.title}</div>
                  <div style={{ fontSize:'.72rem', color:'var(--text-m)', marginTop:'.1rem', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{r.desc}</div>
                </div>
                <div style={{ width:18, height:18, borderRadius:'50%', border:`2px solid ${role===r.val?r.color:'var(--border)'}`, background:role===r.val?r.color:'transparent', display:'flex', alignItems:'center', justifyContent:'center', transition:'all .25s', flexShrink:0 }}>
                  {role===r.val && <div style={{ width:7, height:7, borderRadius:'50%', background:'#fff' }}/>}
                </div>
              </button>
            ))}
          </div>
          <button onClick={()=>setStep(2)} style={{ width:'100%', background:'var(--blue)', color:'#fff', border:'none', padding:'.95rem', borderRadius:8, cursor:'pointer', fontFamily:'Syne,sans-serif', fontSize:'.72rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', boxShadow:'0 6px 20px rgba(26,86,196,.35)', marginBottom:'1rem' }}>
            Davom etish →
          </button>
          <p style={{ textAlign:'center', fontSize:'.82rem', color:'var(--text-m)' }}>
            Hisobingiz bormi? <Link href="/auth/login" style={{ color:'var(--blue)', textDecoration:'none', fontWeight:600 }}>Kirish</Link>
          </p>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div>
          <div style={{ display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 1fr', gap:10 }}>
            <Field label="Ism" id="fname" value={form.fname} onChange={setF('fname')} placeholder="Aziz" error={errors.fname}/>
            <Field label="Familiya" id="lname" value={form.lname} onChange={setF('lname')} placeholder="Tursunov" error={errors.lname}/>
          </div>
          <Field label="Email" id="email" type="email" value={form.email} onChange={setF('email')} placeholder="sizning@email.com" error={errors.email}/>
          <Field label="Telefon" id="phone" type="tel" value={form.phone} onChange={setF('phone')} placeholder="+998 90 123 45 67" error={errors.phone} hint="+ bilan boshlang"/>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap:10, marginTop:'.4rem' }}>
            <button onClick={()=>setStep(1)} style={{ background:'var(--card)', color:'var(--text-b)', border:'1px solid var(--border)', padding:'.9rem', borderRadius:8, cursor:'pointer', fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase' }}>← Orqaga</button>
            <button onClick={()=>{if(validate2())setStep(3)}} style={{ background:'var(--blue)', color:'#fff', border:'none', padding:'.9rem', borderRadius:8, cursor:'pointer', fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', boxShadow:'0 4px 14px rgba(26,86,196,.3)' }}>Davom etish →</button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div>
          <Field label="Pasport seriyasi" id="passport" value={form.passport} onChange={setF('passport')} placeholder="AA1234567" error={errors.passport} hint="2 harf + 7 raqam" mono maxLength={9}/>
          <Field label="Parol" id="pass" type="password" value={form.pass} onChange={setF('pass')} placeholder="Kamida 6 ta belgi" error={errors.pass}/>
          <Field label="Parolni tasdiqlang" id="pass2" type="password" value={form.pass2} onChange={setF('pass2')} placeholder="••••••••" error={errors.pass2}/>
          <div style={{ background:'rgba(26,86,196,.06)', border:'1px solid rgba(26,86,196,.15)', borderRadius:8, padding:'.75rem .9rem', marginBottom:'1rem', display:'flex', gap:8 }}>
            <span style={{ fontSize:14, flexShrink:0 }}>🔒</span>
            <p style={{ fontSize:'.72rem', color:'var(--text-m)', lineHeight:1.5 }}>Pasport ma'lumotingiz xavfsiz saqlanadi va faqat identifikatsiya uchun ishlatiladi.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap:10 }}>
            <button onClick={()=>setStep(2)} style={{ background:'var(--card)', color:'var(--text-b)', border:'1px solid var(--border)', padding:'.9rem', borderRadius:8, cursor:'pointer', fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase' }}>← Orqaga</button>
            <button onClick={handleSubmit} disabled={loading} style={{ background:'var(--blue)', color:'#fff', border:'none', padding:'.9rem', borderRadius:8, cursor:loading?'not-allowed':'pointer', fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', boxShadow:'0 4px 14px rgba(26,86,196,.3)', display:'flex', alignItems:'center', justifyContent:'center', gap:8, opacity:loading?.8:1 }}>
              {loading ? <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ animation:'spin 1s linear infinite' }}><circle cx="12" cy="12" r="10" stroke="#fff" strokeWidth="3" opacity=".25"/><path d="M4 12a8 8 0 018-8" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></svg>Yaratilmoqda...</> : '✓ Hisob yaratish'}
            </button>
          </div>
        </div>
      )}
    </div>
  )

  /* Mobile layout */
  if (isMobile) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', transition:'background .4s' }}>
      {/* Mobile top bar */}
      <div style={{ position:'sticky', top:0, zIndex:50, background:'var(--bg)', borderBottom:'1px solid var(--border)', padding:'.9rem 1.2rem', display:'flex', alignItems:'center', justifyContent:'space-between', backdropFilter:'blur(12px)' }}>
        <SedmeLogo/>
        <ThemeToggle/>
      </div>

      {/* Progress dots */}
      <div style={{ display:'flex', justifyContent:'center', gap:6, padding:'1rem 0 0' }}>
        {[1,2,3].map(n => (
          <div key={n} style={{ width: step===n?24:8, height:8, borderRadius:4, background:step===n?'var(--blue)':step>n?'#34D399':'var(--border)', transition:'all .3s' }}/>
        ))}
      </div>

      <div style={{ padding:'1.2rem 1.2rem 3rem' }}>
        {formPanel}
      </div>
    </div>
  )

  /* Desktop layout — 2 column */
  return (
    <div style={{ minHeight:'100vh', display:'grid', gridTemplateColumns:'1fr 1fr', background:'var(--bg)', transition:'background .4s' }}>
      {/* Left branding */}
      <div style={{
        background: isDark ? 'linear-gradient(150deg,#0A1628 0%,#0F1F3D 50%,#142848 100%)' : 'linear-gradient(150deg,#EBF2FF 0%,#DDE9FF 50%,#D0E1FF 100%)',
        borderRight:'1px solid var(--border)', padding:'3rem 3.5rem',
        display:'flex', flexDirection:'column', justifyContent:'space-between',
        position:'relative', overflow:'hidden', transition:'background .4s',
      }}>
        <div style={{ position:'absolute', top:-120, right:-120, width:320, height:320, borderRadius:'50%', border:'1px solid rgba(26,86,196,.12)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:-80, left:-80, width:260, height:260, borderRadius:'50%', border:'1px solid rgba(26,86,196,.08)', pointerEvents:'none' }}/>

        <SedmeLogo/>

        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:7, background:'rgba(26,86,196,.12)', border:'1px solid rgba(26,86,196,.2)', borderRadius:50, fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:700, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--blue)', padding:'.3rem .9rem', marginBottom:'1.2rem' }}>✈️ Diaspora logistika</div>
          <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'1.9rem', fontWeight:800, lineHeight:1.2, color:'var(--text-h)', marginBottom:'.9rem', transition:'color .4s' }}>
            Chet elda bo'lsangiz ham,<br/>
            <em style={{ fontStyle:'italic', color:'var(--blue)', fontFamily:'Instrument Sans,sans-serif', fontWeight:400 }}>oila doim yaqin</em>
          </h2>
          <p style={{ fontSize:'.85rem', color:'var(--text-b)', marginBottom:'1.8rem', lineHeight:1.7 }}>12,000+ muvaffaqiyatli yetkazish. 40+ dunyo shahri. DHL dan 5x arzon.</p>
          <div style={{ background:isDark?'rgba(255,255,255,.05)':'rgba(255,255,255,.7)', border:'1px solid var(--border-b)', borderRadius:12, padding:'1.2rem', backdropFilter:'blur(10px)', transition:'background .4s' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:'1rem' }}>
              <div style={{ width:36, height:36, borderRadius:8, background:'rgba(74,144,217,.15)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:15, flexShrink:0 }}>✈️</div>
              <div>
                <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.8rem', fontWeight:700, color:'var(--text-h)' }}>Paris → Toshkent</div>
                <div style={{ fontSize:'.7rem', color:'var(--text-m)' }}>Aziz · Bugun 14:00</div>
              </div>
              <div style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap:4, fontFamily:'Syne,sans-serif', fontSize:'.6rem', fontWeight:700, color:'#34D399' }}>
                <span style={{ width:5, height:5, borderRadius:'50%', background:'#34D399', display:'inline-block' }}/>Yetkazildi
              </div>
            </div>
            {[["Tejab qolindi","$77 (80%)"],["Yetkazish","36 soat"],["Og'irlik","3.5 kg"]].map(([l,v]) => (
              <div key={l} style={{ display:'flex', justifyContent:'space-between', fontSize:'.76rem', padding:'.3rem 0', borderTop:'1px solid var(--border)' }}>
                <span style={{ color:'var(--text-m)' }}>{l}</span>
                <span style={{ color:'var(--blue)', fontWeight:700 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.58rem', letterSpacing:'.08em', color:'var(--text-m)' }}>© 2025 SEDME</div>
      </div>

      {/* Right form */}
      <div style={{ padding:'3rem 3.5rem', display:'flex', flexDirection:'column', overflowY:'auto' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2.5rem' }}>
          <Link href="/" style={{ fontFamily:'Syne,sans-serif', fontSize:'.66rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color:'var(--text-m)', textDecoration:'none' }}
            onMouseEnter={e=>(e.currentTarget.style.color='var(--blue)')}
            onMouseLeave={e=>(e.currentTarget.style.color='var(--text-m)')}>← Bosh sahifa</Link>
          <ThemeToggle/>
        </div>
        <div style={{ margin:'auto 0', width:'100%', maxWidth:420 }}>{formPanel}</div>
      </div>
    </div>
  )
}
