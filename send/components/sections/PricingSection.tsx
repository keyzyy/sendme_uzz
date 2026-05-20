'use client'
import { useState } from 'react'
import Link from 'next/link'

const plans = [
  { tier:'Standart', amount:'10%', unit:'yetkazish narxidan', featured:false, feats:["5 kg gacha","7 kun ichida","Asosiy kuzatuv","Qo'llab-quvvatlash"], cta:'Boshlash' },
  { tier:'Premium', amount:'12%', unit:'yetkazish narxidan', featured:true, badge:'Eng mashhur', feats:["15 kg gacha","48 soat ichida","Real-time kuzatuv","Sug'urta qoplamasi","Ustuvor qo'llab-quvvatlash"], cta:'Tanlash →' },
  { tier:'Biznes', amount:'8%', unit:"hajm bo'yicha", featured:false, feats:["Cheklanmagan og'irlik","Dedicated tashuvchi","API integratsiya","Shaxsiy menejer","Korporativ sug'urta"], cta:"Bog'lanish" },
]

function PriceCard({ p }: { p: typeof plans[0] }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{ background:p.featured?'var(--navy)':'var(--card)', border:`1px solid ${p.featured?'var(--navy)':hov?'var(--border-b)':'var(--border)'}`, borderRadius:12, padding:'2rem 1.6rem', position:'relative', overflow:'hidden', transition:'all .3s', transform:hov?'translateY(-4px)':'none', boxShadow:p.featured?(hov?'0 28px 70px rgba(15,31,61,.35)':'0 20px 60px rgba(15,31,61,.2)'):(hov?'0 12px 40px rgba(26,86,196,.1)':'none') }}>
      {p.badge && <span style={{ display:'inline-block', fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', padding:'2px 10px', background:'rgba(74,144,217,.18)', color:'#7BB3E8', borderRadius:50, marginBottom:'.6rem' }}>{p.badge}</span>}
      <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.64rem', fontWeight:600, letterSpacing:'.15em', textTransform:'uppercase', color:p.featured?'rgba(255,255,255,.4)':'var(--text-m)', marginBottom:'.7rem' }}>{p.tier}</div>
      <div style={{ fontFamily:'Syne,sans-serif', fontSize:'2.6rem', fontWeight:800, color:p.featured?'#fff':'var(--text-h)', lineHeight:1, marginBottom:'.2rem', transition:'color .4s' }}>{p.amount}</div>
      <div style={{ fontSize:'.78rem', color:p.featured?'rgba(255,255,255,.4)':'var(--text-m)', marginBottom:'1.4rem' }}>{p.unit}</div>
      <ul style={{ listStyle:'none', marginBottom:'1.6rem' }}>
        {p.feats.map(f=>(
          <li key={f} style={{ fontSize:'.84rem', padding:'.45rem 0', borderBottom:`1px solid ${p.featured?'rgba(255,255,255,.07)':'var(--border)'}`, display:'flex', alignItems:'center', gap:8, color:p.featured?'rgba(255,255,255,.72)':'var(--text-b)', transition:'color .4s' }}>
            <span style={{ color:p.featured?'#7BB3E8':'var(--blue)', fontWeight:700, fontSize:'.75rem', flexShrink:0 }}>✓</span>{f}
          </li>
        ))}
      </ul>
      <Link href="/auth/register" style={{ display:'block', textAlign:'center', fontFamily:'Syne,sans-serif', fontSize:'.68rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', padding:'.82rem', borderRadius:6, textDecoration:'none', background:p.featured?'rgba(255,255,255,.12)':'transparent', border:p.featured?'1px solid rgba(255,255,255,.18)':'1.5px solid var(--border-b)', color:p.featured?'#fff':'var(--blue)', transition:'all .2s' }}>{p.cta}</Link>
    </div>
  )
}

export default function PricingSection() {
  return (
    <section id="pricing" style={{ padding:'clamp(3rem,8vw,6.5rem) 5%', background:'var(--bg2)', transition:'background .4s' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, fontFamily:'Syne,sans-serif', fontSize:'.62rem', fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase', color:'var(--blue)', marginBottom:'1rem' }}>
        <span style={{ width:20, height:2, background:'var(--blue)', display:'inline-block' }}/>Narxlar
      </div>
      <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(1.6rem,3.2vw,3rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-.02em', color:'var(--text-h)', marginBottom:'.8rem', transition:'color .4s' }}>
        Adolatli narx, <em style={{ fontStyle:'italic', color:'var(--blue)', fontFamily:'Instrument Sans,sans-serif', fontWeight:400 }}>shaffof xizmat</em>
      </h2>
      <p style={{ fontSize:'.95rem', lineHeight:1.8, color:'var(--text-b)', maxWidth:480, marginBottom:'3rem', transition:'color .4s' }}>Yashirin to'lovlar yo'q. Faqat bitta komissiya.</p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:16 }}>
        {plans.map(p=><PriceCard key={p.tier} p={p}/>)}
      </div>
    </section>
  )
}
