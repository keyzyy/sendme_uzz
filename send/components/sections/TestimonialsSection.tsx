'use client'
import { useState } from 'react'

const tests = [
  { text:"Parijdan onama uchun ko'ylak yubormoqchi edim. DHL $95 so'radi — SEDME bilan faqat $17!", name:'Azizjon T.', loc:'Paris, Fransiya', ico:'🧑' },
  { text:"Dubaydan har oy oilama jo'nataman. Endi hammasi shu — xavfsiz, tez va judayam arzon.", name:'Malika Y.', loc:'Dubai, BAA', ico:'👩' },
  { text:"Berlindan posilkam Toshkentga 36 soatda yetib bordi. Real-time kuzatuv bor — zo'r!", name:'Sherzod N.', loc:'Berlin, Germaniya', ico:'🧓' },
]

function TestCard({ t }: { t: typeof tests[0] }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{ background:'var(--card)', border:`1px solid ${hov?'var(--border-b)':'var(--border)'}`, borderRadius:12, padding:'1.8rem', transition:'all .3s', transform:hov?'translateY(-3px)':'none', boxShadow:hov?'0 12px 40px rgba(26,86,196,.1)':'none' }}>
      <div style={{ fontFamily:'Syne,sans-serif', fontSize:'2.5rem', fontWeight:800, color:'rgba(26,86,196,.12)', lineHeight:.6, marginBottom:'.8rem' }}>"</div>
      <p style={{ fontSize:'.9rem', lineHeight:1.75, color:'var(--text-b)', marginBottom:'1.3rem', fontStyle:'italic', transition:'color .4s' }}>{t.text}</p>
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ width:34, height:34, borderRadius:8, background:'var(--card)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', flexShrink:0 }}>{t.ico}</div>
        <div>
          <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.82rem', fontWeight:700, color:'var(--text-h)', transition:'color .4s' }}>{t.name}</div>
          <div style={{ fontSize:'.7rem', color:'var(--text-m)', marginTop:'.1rem', transition:'color .4s' }}>{t.loc}</div>
        </div>
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section id="reviews" style={{ padding:'clamp(3rem,8vw,6.5rem) 5%', background:'var(--bg)', transition:'background .4s' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, fontFamily:'Syne,sans-serif', fontSize:'.62rem', fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase', color:'var(--blue)', marginBottom:'1rem' }}>
        <span style={{ width:20, height:2, background:'var(--blue)', display:'inline-block' }}/>Mijozlar fikri
      </div>
      <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(1.6rem,3.2vw,3rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-.02em', color:'var(--text-h)', marginBottom:'.8rem', transition:'color .4s' }}>
        Ular allaqachon <em style={{ fontStyle:'italic', color:'var(--blue)', fontFamily:'Instrument Sans,sans-serif', fontWeight:400 }}>ishonishadi</em>
      </h2>
      <p style={{ fontSize:'.95rem', lineHeight:1.8, color:'var(--text-b)', maxWidth:480, marginBottom:'3rem', transition:'color .4s' }}>40+ shahardan diaspora oilalari bilan bog'liq.</p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:16 }}>
        {tests.map(t=><TestCard key={t.name} t={t}/>)}
      </div>
    </section>
  )
}
