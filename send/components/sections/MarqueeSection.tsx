'use client'
export default function MarqueeSection() {
  const cities = ['Toshkent','Paris','London','Berlin','Dubai','Istanbul','Moskva','New York','Seoul','Tokyo','Milano','Amsterdam']
  const doubled = [...cities,...cities]
  return (
    <div style={{ padding:'1.2rem 0', background:'var(--marq-bg)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', overflow:'hidden', backdropFilter:'blur(10px)', transition:'background .4s' }}>
      <div style={{ display:'flex', gap:'3rem', width:'max-content', animation:'sedme-marq 26s linear infinite' }}>
        {doubled.map((c,i) => (
          <span key={i} style={{ fontFamily:'Syne,sans-serif', fontSize:'.68rem', fontWeight:600, letterSpacing:'.15em', color:'var(--marq-c)', textTransform:'uppercase', whiteSpace:'nowrap', transition:'color .4s' }}>{c}</span>
        ))}
      </div>
    </div>
  )
}
