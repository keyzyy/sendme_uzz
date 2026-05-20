'use client'
import { useState } from 'react'
const stats=[{num:'12',suffix:'K+',label:'Muvaffaqiyatli yetkazish'},{num:'40',suffix:'+',label:'Dunyo shaharlari'},{num:'4.9',suffix:'★',label:"O'rtacha reyting"},{num:'5',suffix:'x',label:'DHL dan arzon'}]
function StatCard({s,last}:{s:typeof stats[0];last:boolean}){
  const[hov,setHov]=useState(false)
  return(
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{padding:'2.4rem 5%',borderRight:last?'none':'1px solid var(--border)',position:'relative',overflow:'hidden',background:hov?'var(--card)':'transparent',transition:'background .3s',cursor:'default'}}>
      <div style={{fontFamily:'Syne,sans-serif',fontSize:'clamp(2rem,4vw,3rem)',fontWeight:800,color:'var(--text-h)',lineHeight:1,transition:'color .4s'}}>{s.num}<span style={{color:'var(--blue)'}}>{s.suffix}</span></div>
      <div style={{fontSize:'.75rem',color:'var(--text-m)',marginTop:'.4rem',transition:'color .4s'}}>{s.label}</div>
      <div style={{position:'absolute',bottom:0,left:0,right:0,height:2,background:'var(--blue)',transform:hov?'scaleX(1)':'scaleX(0)',transformOrigin:'left',transition:'transform .5s'}}/>
    </div>
  )
}
export default function StatsSection(){
  return(
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))',background:'var(--bg)',borderBottom:'1px solid var(--border)',transition:'background .4s'}}>
      {stats.map((s,i)=><StatCard key={s.label} s={s} last={i===stats.length-1}/>)}
    </div>
  )
}
