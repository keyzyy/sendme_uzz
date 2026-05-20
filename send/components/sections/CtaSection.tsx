'use client'
import { useState } from 'react'
export default function CtaSection() {
  const [email,setEmail]=useState('')
  const [sent,setSent]=useState(false)
  return (
    <section style={{ padding:'8rem 5%', background:'var(--navy)', textAlign:'center', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 60% 60% at 50% 50%,rgba(26,86,196,.15) 0%,transparent 70%)', pointerEvents:'none' }}/>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, fontFamily:'Syne,sans-serif', fontSize:'.64rem', fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(74,144,217,.8)', marginBottom:'1.1rem', position:'relative' }}>
        <span style={{ width:22, height:2, background:'var(--sky)', display:'inline-block' }}/>Hozir boshlang
      </div>
      <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(2rem,4vw,3.6rem)', fontWeight:800, lineHeight:1.1, color:'#fff', margin:'0 auto 1rem', maxWidth:580, position:'relative' }}>
        Birinchi posilkangizda<br/><em style={{ fontStyle:'italic', color:'var(--sky)', fontFamily:'Instrument Sans,sans-serif', fontWeight:400 }}>50% chegirma</em>
      </h2>
      <p style={{ fontSize:'1rem', color:'rgba(255,255,255,.48)', marginBottom:'2.5rem', position:'relative' }}>Email kiriting — biz siz bilan bog'lanamiz.</p>
      {sent ? (
        <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.8rem', letterSpacing:'.15em', textTransform:'uppercase', color:'var(--sky)', position:'relative' }}>✓ RAHMAT! TEZDA BOG'LANAMIZ.</div>
      ) : (
        <div style={{ display:'flex', maxWidth:400, margin:'0 auto', borderRadius:6, overflow:'hidden', boxShadow:'0 8px 30px rgba(0,0,0,.3)', position:'relative' }}>
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="sizning@email.com"
            style={{ flex:1, background:'rgba(255,255,255,.08)', border:'1px solid rgba(255,255,255,.12)', borderRight:'none', color:'#fff', fontFamily:'Instrument Sans,sans-serif', fontSize:'.9rem', padding:'1rem 1.2rem', outline:'none' }}/>
          <button onClick={()=>{ if(email.includes('@')){setSent(true)} }}
            style={{ fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'var(--navy)', background:'var(--sky)', border:'none', padding:'1rem 1.4rem', cursor:'pointer', whiteSpace:'nowrap' }}>
            Yuborish →
          </button>
        </div>
      )}
    </section>
  )
}
