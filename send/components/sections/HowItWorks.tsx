'use client'
import { useState } from 'react'

const steps = [
  { n:'01', ico:'📦', title:'Posilkangizni joylashtiring', desc:"Qayerdan, qayerga, qancha og'irlik — kiriting. Mos tashuvchi darhol topiladi." },
  { n:'02', ico:'✈️', title:'Tashuvchi bilan uchrashing',  desc:"Verifikatsiya qilingan yo'lovchi — O'zbekistonga qaytayotgan ishonchli insonlar." },
  { n:'03', ico:'🎉', title:'Oilangiz qabul qiladi',       desc:"Posilka eshik oldiga yetkaziladi. Real-time kuzatuv bilan har qadam nazoratda." },
]

function Step({ s }: { s: typeof steps[0] }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{ background:hov?'var(--card)':'var(--bg)', padding:'2.4rem 2rem', position:'relative', overflow:'hidden', transition:'background .3s', boxShadow:hov?'inset 0 0 0 1.5px var(--blue)':'none' }}>
      <span style={{ fontFamily:'Syne,sans-serif', fontSize:'4.5rem', fontWeight:800, color:'rgba(26,86,196,.07)', lineHeight:1, position:'absolute', top:'1.2rem', right:'1.5rem' }}>{s.n}</span>
      <div style={{ width:46, height:46, borderRadius:10, background:'var(--card)', border:'1px solid var(--border-b)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem', marginBottom:'1.2rem' }}>{s.ico}</div>
      <h3 style={{ fontFamily:'Syne,sans-serif', fontSize:'1rem', fontWeight:700, color:'var(--text-h)', marginBottom:'.6rem', transition:'color .4s' }}>{s.title}</h3>
      <p style={{ fontSize:'.875rem', lineHeight:1.75, color:'var(--text-b)', transition:'color .4s' }}>{s.desc}</p>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section id="how" style={{ padding:'clamp(3rem,8vw,6.5rem) 5%', background:'var(--bg)', transition:'background .4s' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, fontFamily:'Syne,sans-serif', fontSize:'.62rem', fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase', color:'var(--blue)', marginBottom:'1rem' }}>
        <span style={{ width:20, height:2, background:'var(--blue)', display:'inline-block' }}/>Jarayon
      </div>
      <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(1.6rem,3.2vw,3rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-.02em', color:'var(--text-h)', marginBottom:'.8rem', transition:'color .4s' }}>
        Uch qadamda — <em style={{ fontStyle:'italic', color:'var(--blue)', fontFamily:'Instrument Sans,sans-serif', fontWeight:400 }}>tamom</em>
      </h2>
      <p style={{ fontSize:'.95rem', lineHeight:1.8, color:'var(--text-b)', maxWidth:480, marginBottom:'3rem', transition:'color .4s' }}>Hech qanday murakkab hujjat yo'q. Posilkangizni topshirasiz — biz qolganini hal qilamiz.</p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:1, background:'var(--border)' }}>
        {steps.map(s => <Step key={s.n} s={s}/>)}
      </div>
    </section>
  )
}
