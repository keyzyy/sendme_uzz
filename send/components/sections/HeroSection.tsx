'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useTheme } from '@/lib/theme'

const CITIES: Record<string,{lat:number;lon:number;color:string;name:string}> = {
  tashkent:{lat:41.3,lon:69.3,  color:'#4A90D9',name:'Toshkent'},
  dubai:   {lat:25.2,lon:55.3,  color:'#F59E0B',name:'Dubai'},
  moscow:  {lat:55.7,lon:37.6,  color:'#60A5FA',name:'Moskva'},
  newyork: {lat:40.7,lon:-74.0, color:'#34D399',name:'New York'},
  london:  {lat:51.5,lon:-0.1,  color:'#A78BFA',name:'London'},
  paris:   {lat:48.9,lon:2.3,   color:'#FCD34D',name:'Paris'},
  berlin:  {lat:52.5,lon:13.4,  color:'#6EE7B7',name:'Berlin'},
  seoul:   {lat:37.6,lon:126.9, color:'#FB7185',name:'Seoul'},
  tokyo:   {lat:35.7,lon:139.7, color:'#F9A8D4',name:'Tokyo'},
  istanbul:{lat:41.0,lon:28.9,  color:'#FDA4AF',name:'Istanbul'},
}

const ROUTES=[['paris','tashkent'],['london','tashkent'],['berlin','tashkent'],['moscow','tashkent'],['dubai','tashkent'],['newyork','tashkent'],['seoul','tashkent'],['tokyo','tashkent'],['istanbul','tashkent'],['newyork','london'],['london','dubai'],['paris','moscow'],['berlin','istanbul']]

const TICKERS=[
  {val:'Nodira R.',route:'Paris → Toshkent',kg:'2.3'},
  {val:'Jasur M.',route:'Dubai → Namangan',kg:'5.0'},
  {val:'Kamola S.',route:'Berlin → Samarqand',kg:'1.8'},
  {val:'Timur A.',route:'London → Toshkent',kg:'4.0'},
  {val:'Sardor Y.',route:'Seoul → Toshkent',kg:'6.2'},
]

function latLon(lat:number,lon:number,W:number,H:number):[number,number]{
  const x=((lon+180)/360)*W
  const y=H/2-(W*Math.log(Math.tan(Math.PI/4+(lat*Math.PI/180)/2))/(2*Math.PI))
  return[x,y]
}

export default function HeroSection(){
  const canvasRef=useRef<HTMLCanvasElement>(null)
  const animRef=useRef<number>(0)
  const {theme}=useTheme()
  const [ticker,setTicker]=useState(0)
  const [flightCount,setFlightCount]=useState(24)
  const [tickerVis,setTickerVis]=useState(true)
  const [isMobile,setIsMobile]=useState(false)

  useEffect(()=>{
    const check=()=>setIsMobile(window.innerWidth<768)
    check(); window.addEventListener('resize',check)
    return ()=>window.removeEventListener('resize',check)
  },[])

  useEffect(()=>{
    const id=setInterval(()=>{setTickerVis(false);setTimeout(()=>{setTicker(t=>(t+1)%TICKERS.length);setTickerVis(true)},350)},3500)
    return ()=>clearInterval(id)
  },[])

  useEffect(()=>{
    const id=setInterval(()=>setFlightCount(20+Math.floor(Math.random()*12)),4000)
    return ()=>clearInterval(id)
  },[])

  useEffect(()=>{
    const canvas=canvasRef.current; if(!canvas) return
    const ctx=canvas.getContext('2d')!
    const resize=()=>{canvas.width=canvas.offsetWidth;canvas.height=canvas.offsetHeight}
    resize(); window.addEventListener('resize',resize)

    const flights=ROUTES.map(([from,to])=>({
      from:CITIES[from],to:CITIES[to],progress:Math.random(),
      speed:0.0007+Math.random()*0.0006,trailLen:0.10+Math.random()*0.08,
      color:CITIES[from].color,size:1.4+Math.random()*0.8,phase:Math.random()*Math.PI*2,
    }))

    function getBez(p:number,x1:number,y1:number,x2:number,y2:number):[number,number]{
      const mx=(x1+x2)/2,my=(y1+y2)/2-Math.abs(x2-x1)*0.22-55
      return[(1-p)*(1-p)*x1+2*(1-p)*p*mx+p*p*x2,(1-p)*(1-p)*y1+2*(1-p)*p*my+p*p*y2]
    }

    const continents=['M 75,60 L 85,55 L 105,48 L 135,44 L 165,41 L 185,46 L 200,58 L 210,76 L 212,100 L 205,130 L 195,158 L 185,182 L 170,196 L 148,205 L 125,210 L 112,220 L 105,210 L 92,196 L 78,178 L 68,155 L 62,130 L 60,102 L 62,80 Z','M 188,22 L 205,18 L 222,24 L 228,36 L 220,50 L 205,54 L 190,46 Z','M 148,238 L 168,233 L 192,238 L 208,254 L 212,278 L 206,308 L 192,335 L 175,360 L 160,372 L 148,368 L 138,350 L 130,322 L 126,292 L 126,262 L 130,248 Z','M 428,52 L 448,46 L 464,46 L 478,54 L 484,68 L 476,80 L 460,88 L 440,90 L 424,84 L 416,72 Z','M 406,56 L 416,52 L 422,62 L 416,72 L 406,74 L 400,64 Z','M 445,28 L 462,24 L 476,32 L 478,48 L 464,54 L 448,50 L 438,40 Z','M 466,46 L 518,38 L 570,36 L 625,40 L 668,46 L 705,55 L 718,68 L 712,84 L 686,93 L 646,94 L 600,90 L 555,86 L 510,82 L 478,74 L 462,62 Z','M 436,106 L 458,100 L 480,98 L 498,108 L 506,126 L 508,152 L 504,182 L 492,212 L 476,238 L 458,258 L 440,265 L 424,258 L 412,240 L 406,216 L 406,188 L 410,162 L 416,136 L 422,118 Z','M 498,106 L 528,98 L 554,102 L 562,116 L 556,132 L 536,138 L 510,132 L 500,118 Z','M 556,126 L 595,122 L 622,128 L 634,144 L 630,165 L 616,178 L 596,184 L 574,178 L 558,162 L 552,146 Z','M 632,62 L 678,56 L 718,56 L 746,64 L 752,82 L 748,100 L 730,112 L 702,114 L 672,110 L 646,104 L 628,92 L 622,76 Z','M 636,120 L 665,115 L 690,120 L 698,134 L 690,148 L 668,152 L 645,146 L 632,134 Z','M 752,70 L 764,66 L 772,74 L 768,86 L 758,90 L 748,82 Z','M 700,286 L 736,276 L 768,278 L 796,288 L 806,308 L 800,332 L 786,348 L 760,356 L 730,352 L 708,340 L 696,318 L 694,300 Z']

    function draw(){
      const W=canvas.width,H=canvas.height
      const isDark=document.documentElement.getAttribute('data-theme')==='dark'
      ctx.clearRect(0,0,W,H)
      ctx.fillStyle=isDark?'#040B16':'#1A2E54'
      ctx.fillRect(0,0,W,H)
      ctx.fillStyle=isDark?'rgba(26,86,196,0.20)':'rgba(26,86,196,0.28)'
      ctx.strokeStyle=isDark?'rgba(74,144,217,0.28)':'rgba(74,144,217,0.45)'
      ctx.lineWidth=0.6
      continents.forEach(d=>{const p=new Path2D(d);ctx.fill(p);ctx.stroke(p)})
      ctx.strokeStyle=isDark?'rgba(74,144,217,0.05)':'rgba(74,144,217,0.07)'
      ctx.lineWidth=0.4
      ;[125,250,375].forEach(y=>{ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()})
      ;[200,400,600,800].forEach(x=>{ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()})
      ctx.setLineDash([3,7])
      ROUTES.forEach(([from,to])=>{
        const[x1,y1]=latLon(CITIES[from].lat,CITIES[from].lon,W,H)
        const[x2,y2]=latLon(CITIES[to].lat,CITIES[to].lon,W,H)
        const mx=(x1+x2)/2,my=(y1+y2)/2-Math.abs(x2-x1)*0.22-55
        ctx.beginPath();ctx.moveTo(x1,y1);ctx.quadraticCurveTo(mx,my,x2,y2)
        ctx.strokeStyle=isDark?'rgba(74,144,217,0.09)':'rgba(74,144,217,0.16)'
        ctx.lineWidth=0.8;ctx.stroke()
      })
      ctx.setLineDash([])
      const now=Date.now()
      Object.values(CITIES).forEach(c=>{
        const[cx,cy]=latLon(c.lat,c.lon,W,H)
        const pulse=0.5+0.5*Math.sin(now*0.0025+c.lat)
        const g=ctx.createRadialGradient(cx,cy,0,cx,cy,12+pulse*5)
        g.addColorStop(0,c.color+'30');g.addColorStop(1,'transparent')
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,12+pulse*5,0,Math.PI*2);ctx.fill()
        ctx.beginPath();ctx.arc(cx,cy,3,0,Math.PI*2);ctx.fillStyle=c.color;ctx.fill()
        ctx.beginPath();ctx.arc(cx,cy,1.2,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill()
      })
      flights.forEach(f=>{
        f.progress+=f.speed; if(f.progress>1)f.progress=0
        const[fx1,fy1]=latLon(f.from.lat,f.from.lon,W,H)
        const[fx2,fy2]=latLon(f.to.lat,f.to.lon,W,H)
        const t=f.progress,tS=Math.max(0,t-f.trailLen)
        const[px,py]=getBez(t,fx1,fy1,fx2,fy2)
        ctx.beginPath()
        for(let i=0;i<=20;i++){const st=tS+(t-tS)*(i/20);const[tx,ty]=getBez(st,fx1,fy1,fx2,fy2);i===0?ctx.moveTo(tx,ty):ctx.lineTo(tx,ty)}
        const g2=ctx.createLinearGradient(...getBez(tS,fx1,fy1,fx2,fy2),...getBez(t,fx1,fy1,fx2,fy2))
        g2.addColorStop(0,'transparent');g2.addColorStop(1,f.color+'CC')
        ctx.strokeStyle=g2;ctx.lineWidth=1.3;ctx.stroke()
        const blink=0.7+0.3*Math.sin(now*0.007+f.phase)
        ctx.save();ctx.shadowBlur=10;ctx.shadowColor=f.color
        ctx.beginPath();ctx.arc(px,py,f.size*blink,0,Math.PI*2);ctx.fillStyle=f.color;ctx.fill()
        ctx.restore()
        ctx.beginPath();ctx.arc(px,py,f.size*0.45,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill()
      })
      animRef.current=requestAnimationFrame(draw)
    }
    animRef.current=requestAnimationFrame(draw)
    return ()=>{cancelAnimationFrame(animRef.current);window.removeEventListener('resize',resize)}
  },[])

  const t=TICKERS[ticker]

  return (
    <section style={{ position:'relative', width:'100%', height:'100vh', overflow:'hidden', minHeight: isMobile?500:600 }}>
      <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:0 }}/>
      <div style={{ position:'absolute', inset:0, zIndex:1, background:'var(--hero-fade)', transition:'background .4s' }}/>
      <div style={{ position:'absolute', inset:0, zIndex:1, background:'var(--hero-vig)', transition:'background .4s' }}/>

      {/* Top labels */}
      <div style={{ position:'absolute', top:isMobile?76:88, right:'2%', zIndex:4, fontFamily:'Syne,sans-serif', fontSize:'.55rem', fontWeight:600, letterSpacing:'.2em', textTransform:'uppercase', color:theme==='dark'?'rgba(255,255,255,.3)':'rgba(15,31,61,.4)', background:'var(--card-bg)', border:'1px solid var(--border-b)', padding:'4px 10px', borderRadius:4, backdropFilter:'blur(10px)', display: isMobile?'none':'block' }}>SEDME · Jonli Parvoz</div>
      <div style={{ position:'absolute', top:isMobile?76:88, left:'5%', zIndex:4, display:'flex', alignItems:'center', gap:6, fontFamily:'Syne,sans-serif', fontSize:'.55rem', fontWeight:600, letterSpacing:'.15em', textTransform:'uppercase', color:'rgba(74,217,120,.85)', background:'var(--card-bg)', border:'1px solid rgba(74,217,120,.2)', padding:'4px 10px', borderRadius:4, backdropFilter:'blur(10px)' }}>
        <span style={{ width:5, height:5, borderRadius:'50%', background:'#4ADE80', display:'inline-block', animation:'sedme-blink 1.4s infinite' }}/>Faol
      </div>

      {/* Content */}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, zIndex:3, padding: isMobile?'0 1.2rem 2rem':'0 5% 3.5rem' }}>
        {/* Badge */}
        <div style={{ display:'inline-flex', alignItems:'center', gap:7, background:'rgba(74,144,217,.15)', border:'1px solid rgba(74,144,217,.35)', color:'#7BB3E8', borderRadius:50, fontFamily:'Syne,sans-serif', fontSize:'.58rem', fontWeight:600, letterSpacing:'.12em', textTransform:'uppercase', padding:'.3rem .85rem', marginBottom:'1rem', backdropFilter:'blur(8px)' }}>
          <span style={{ width:5, height:5, borderRadius:'50%', background:'#4ADE80', display:'inline-block', animation:'sedme-blink 1.5s infinite' }}/>
          Jonli · 40+ Davlat
        </div>

        <h1 style={{ fontFamily:'Syne,sans-serif', fontSize:isMobile?'clamp(1.8rem,7vw,2.8rem)':'clamp(2.2rem,4.5vw,4rem)', fontWeight:800, lineHeight:1.07, letterSpacing:'-.025em', color:theme==='dark'?'#fff':'var(--navy)', textShadow:'var(--ts)', marginBottom:'.9rem' }}>
          Chegara bilmagan<br/>
          <span style={{ color:'var(--sky)' }}>logistika</span>{' '}
          <em style={{ fontFamily:'Instrument Sans,sans-serif', fontWeight:400, fontStyle:'italic', fontSize:isMobile?'clamp(1.2rem,5vw,2rem)':'clamp(1.5rem,3vw,2.8rem)', color:theme==='dark'?'rgba(255,255,255,.65)':'rgba(15,31,61,.65)', display:'block', marginTop:'.1rem' }}>diaspora uchun.</em>
        </h1>

        <p style={{ fontSize:isMobile?'.82rem':'.96rem', lineHeight:1.75, color:theme==='dark'?'rgba(255,255,255,.58)':'rgba(15,31,61,.65)', maxWidth:440, marginBottom:'1.5rem', textShadow:theme==='dark'?'0 1px 8px rgba(0,0,0,.4)':'none' }}>
          DHL dan 5x arzon · 48 soat ichida · Haqiqiy odamlar orqali
        </p>

        <div style={{ display:'flex', gap:'.7rem', flexWrap:'wrap', marginBottom:'1.8rem' }}>
          <Link href="/auth/register" style={{ fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:700, letterSpacing:'.09em', textTransform:'uppercase', color:'#fff', background:'var(--blue)', padding:isMobile?'.8rem 1.4rem':'.85rem 2rem', borderRadius:5, textDecoration:'none', boxShadow:'0 6px 20px rgba(26,86,196,.4)', display:'inline-block' }}>Hozir boshlash →</Link>
          <a href="#how" style={{ fontFamily:'Syne,sans-serif', fontSize:'.7rem', fontWeight:600, letterSpacing:'.09em', textTransform:'uppercase', color:theme==='dark'?'rgba(255,255,255,.75)':'rgba(15,31,61,.75)', border:'1px solid '+(theme==='dark'?'rgba(255,255,255,.22)':'rgba(15,31,61,.22)'), padding:isMobile?'.8rem 1.2rem':'.85rem 2rem', borderRadius:5, textDecoration:'none', background:theme==='dark'?'rgba(255,255,255,.06)':'rgba(255,255,255,.7)', backdropFilter:'blur(8px)', display:'inline-block' }}>Qanday ishlaydi?</a>
        </div>

        {/* Stats */}
        <div style={{ display:'flex', gap:0, borderTop:'1px solid '+(theme==='dark'?'rgba(255,255,255,.1)':'rgba(15,31,61,.1)'), paddingTop:'1.2rem' }}>
          {[['12K+','Yetkazish'],['40+','Mamlakat'],['4.9★','Reyting'],['5x','Arzon']].map(([n,l],i)=>(
            <div key={l} style={{ paddingRight:isMobile?'1rem':'1.8rem', marginRight:isMobile?'1rem':'1.8rem', borderRight:i<3?'1px solid '+(theme==='dark'?'rgba(255,255,255,.08)':'rgba(15,31,61,.08)'):'none' }}>
              <div style={{ fontFamily:'Syne,sans-serif', fontSize:isMobile?'1.3rem':'1.7rem', fontWeight:800, color:theme==='dark'?'#fff':'var(--navy)', lineHeight:1 }}>{n.slice(0,-1)}<span style={{ color:'var(--sky)' }}>{n.slice(-1)}</span></div>
              <div style={{ fontSize:'.65rem', color:theme==='dark'?'rgba(255,255,255,.38)':'rgba(15,31,61,.48)', marginTop:'.2rem' }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Live badges — desktop only */}
        {!isMobile && (
          <div style={{ position:'absolute', bottom:'3.5rem', right:'5%', display:'flex', flexDirection:'column', gap:10 }}>
            <div style={{ background:'var(--card-bg)', border:'1px solid var(--border-b)', borderRadius:10, padding:'.85rem 1.2rem', backdropFilter:'blur(14px)', display:'flex', alignItems:'center', gap:12, minWidth:220 }}>
              <span style={{ fontSize:18 }}>✈️</span>
              <div>
                <div style={{ fontFamily:'Syne,sans-serif', fontSize:'1.1rem', fontWeight:800, color:theme==='dark'?'#fff':'var(--navy)' }}>{flightCount}</div>
                <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.6rem', color:theme==='dark'?'rgba(255,255,255,.4)':'rgba(15,31,61,.45)' }}>Faol parvozlar</div>
              </div>
            </div>
            <div style={{ background:'var(--card-bg)', border:'1px solid var(--border-b)', borderRadius:10, padding:'.75rem 1.1rem', backdropFilter:'blur(14px)', minWidth:220, opacity:tickerVis?1:0, transition:'opacity .35s' }}>
              <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.6rem', color:theme==='dark'?'rgba(255,255,255,.38)':'rgba(15,31,61,.4)', marginBottom:3 }}>Yangi buyurtma</div>
              <div style={{ fontFamily:'Syne,sans-serif', fontSize:'.75rem', fontWeight:700, color:theme==='dark'?'#fff':'var(--navy)' }}>{t.val}</div>
              <div style={{ fontSize:'.7rem', color:theme==='dark'?'rgba(255,255,255,.48)':'rgba(15,31,61,.55)' }}>{t.route} · {t.kg}kg</div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
