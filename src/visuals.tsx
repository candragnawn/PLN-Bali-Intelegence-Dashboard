import { useEffect, useId, useRef, useState } from 'react'
import { colors, fmt } from './data'

const paths:Record<string,string>={
  bolt:'M13 2 4 14h7l-1 8 10-12h-7l1-8Z',arrow:'M5 12h14m-6-6 6 6-6 6',upRight:'M6 18 18 6M8 6h10v10',down:'m6 9 6 6 6-6',pin:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 10h.01',calendar:'M8 3v4m8-4v4M3 10h18M5 5h14a2 2 0 0 1 2 2v13H3V7a2 2 0 0 1 2-2Z',
  info:'M12 11v5m0-8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',pulse:'M3 12h4l3-7 4 14 3-7h4',layers:'m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  bars:'M4 19h16M7 15v-4m5 4V5m5 10V8',alert:'M10.3 4.7 2.6 18a1 1 0 0 0 .9 1.5h17a1 1 0 0 0 .9-1.5L13.7 4.7a2 2 0 0 0-3.4 0ZM12 9v4m0 3h.01',
  search:'m21 21-4.4-4.4M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',close:'m6 6 12 12M18 6 6 18',left:'m15 18-6-6 6-6',right:'m9 18 6-6-6-6',check:'m4 12 5 5L20 6',copy:'M8 8h12v12H8zM16 4H4v12',
  filter:'M4 6h16M7 12h10m-7 6h4',heart:'M20 5c-3-3-7-1-8 2-1-3-5-5-8-2-5 5 2 12 8 15 6-3 13-10 8-15Z',chat:'M21 11a9 8 0 0 1-9 8 10 10 0 0 1-4-.8L3 20l1.5-4A8 8 0 0 1 3 11a9 8 0 0 1 18 0Z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  refresh:'M20 7v5h-5M4 17v-5h5m-4-2a7 7 0 0 1 12-4l3 6m-16 0 3 6a7 7 0 0 0 12-4',file:'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6',inbox:'m3 13 3-8h12l3 8v6H3v-6Zm0 0h5l2 3h4l2-3h5',grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20m-10-10a10 17 0 0 1 0 20 10 17 0 0 1 0-20Z',
}
export function Icon({name,size=18,className=''}:{name:string;size?:number;className?:string}){
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}
export function BrandMark(){
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className="shrink-0">
    <rect width="20" height="20" rx="4.5" fill="var(--pln-yellow)"/>
    <path d="M11.6 3.5 6.8 10.6h3.3l-.9 5.9 4.8-7.1h-3.3l.9-5.9Z" fill="var(--pln-red)"/>
    <g stroke="var(--pln-blue)" strokeWidth="1.25" strokeLinecap="round" fill="none">
      <path d="M3 13.4q1.4-.9 2.8 0"/><path d="M3 15.6q1.4-.9 2.8 0"/><path d="M3 17.8q1.4-.9 2.8 0"/>
    </g>
  </svg>
}

const bali='M20 121 34 110 49 112 65 101 82 105 105 88 131 73 150 67 172 54 197 46 219 54 237 73 252 70 271 80 294 77 316 66 338 69 351 58 370 64 389 81 411 92 424 111 419 126 400 132 385 143 362 147 347 158 326 161 309 174 306 190 312 197 307 208 287 211 275 203 274 191 284 186 280 174 267 166 244 166 228 160 203 160 184 153 163 155 144 149 130 153 108 144 89 147 71 145 54 139 34 141 22 132Z'
export function BaliMap(){
  const id=useId()
  return <svg viewBox="0 0 490 268" role="img" aria-label="Ilustrasi peta Bali: Buleleng, Badung, Gianyar dan Denpasar" className="w-full overflow-visible">
    <defs><pattern id={`${id}grid`} width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="var(--map-neutral)" strokeOpacity=".13" strokeWidth=".8"/></pattern><pattern id={`${id}dots`} width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".66" fill="var(--map-tint)" opacity=".58"/></pattern><clipPath id={`${id}clip`}><path d={bali}/></clipPath><radialGradient id={`${id}fade`}><stop offset="25%" stopColor="white"/><stop offset="100%"/></radialGradient><mask id={`${id}mask`}><rect width="490" height="268" fill={`url(#${id}fade)`}/></mask></defs>
    <rect width="490" height="268" fill={`url(#${id}grid)`} mask={`url(#${id}mask)`}/>
    <g fill="none" stroke="var(--map-tint)" strokeWidth=".6" opacity=".23"><ellipse cx="244" cy="132" rx="230" ry="95"/><ellipse cx="244" cy="132" rx="215" ry="83"/><path d="M244 21v220M10 132h460"/></g>
    <path d={bali} fill="var(--map-tint)" fillOpacity=".08" stroke="var(--map-tint)" strokeOpacity=".47" strokeWidth="1.2"/>
    <path d={bali} fill={`url(#${id}dots)`}/>
    <g clipPath={`url(#${id}clip)`} fill="none" stroke="var(--map-tint)" strokeOpacity=".28" strokeWidth=".65">{Array.from({length:12},(_,i)=><path key={i} d={`M-10 ${109+i*5} Q64 ${135-i*3} 125 ${93+i*5} T236 ${85+i*7} T337 ${105+i*4} T472 ${76+i*8}`}/>)}<path d="m120 64 24 38-2 43m80-103 8 38-25 30 30 59m55-104-15 41 26 25-8 51m54-116 12 40-11 49" strokeDasharray="3 3"/></g>
    <path d="m356 187 16-10 18 6 17 13-3 13-16 4-12-6-15 0-7-10Zm-13-10 6-6 10 2-5 7Z" fill={`url(#${id}dots)`} stroke="var(--map-tint)" strokeOpacity=".46"/>
    {[{x:185,y:73,tx:155,ty:34,name:'BULELENG',color:'var(--map-neutral)'},{x:321,y:127,tx:354,ty:109,name:'GIANYAR',color:'var(--map-ok)'},{x:273,y:150,tx:202,ty:188,name:'BADUNG',color:'var(--alert-on-dark)'},{x:297,y:177,tx:312,ty:228,name:'DENPASAR',color:'var(--map-ok)'}].map(p=><g key={p.name} style={{color:p.color}}><path d={`M${p.x} ${p.y} L${p.tx} ${p.ty+4} h${p.tx<p.x?-13:13}`} stroke="currentColor" strokeWidth=".7" strokeOpacity=".75" fill="none"/><circle cx={p.x} cy={p.y} r="9" stroke="currentColor" strokeOpacity=".52" fill="none"/><circle cx={p.x} cy={p.y} r="3.2" fill="currentColor"/><text x={p.tx+(p.tx<p.x?-17:17)} y={p.ty+7} textAnchor={p.tx<p.x?'end':'start'} fill="currentColor" fontSize="10" letterSpacing="1.3" fontFamily="JetBrains Mono,monospace">{p.name}</text></g>)}
    <g stroke="var(--map-neutral)" opacity=".54" fill="none" strokeWidth=".8"><path d="M21 23h13M21 23v13m431-13h-13m13 0v13M21 239h13m-13 0v-13m431 13h-13m13 0v-13"/></g>
  </svg>
}

export function Spark({values,color='currentColor'}:{values:number[];color?:string}){
  const max=Math.max(...values,1), min=Math.min(...values,0)
  const pts=values.map((v,i)=>`${i*100/Math.max(1,values.length-1)},${29-(v-min)/(max-min)*24}`).join(' ')
  return <svg aria-hidden="true" viewBox="0 0 100 34" className="h-8 w-[82px] max-w-full xl:w-[90px]"><path d="M0 31h100" stroke="currentColor" strokeOpacity=".16" strokeDasharray="2 3"/><polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
export type ChartPoint={label:string;values:number[];issue?:string}
export function LineChart({rows,series,percent=false,unit='',annotations=false,height=250}:{rows:ChartPoint[];series:{label:string;color:string;dashed?:boolean}[];percent?:boolean;unit?:string;annotations?:boolean;height?:number}) {
  const id=useId(),[hidden,setHidden]=useState<string[]>([]),[hover,setHover]=useState<number|null>(null),[width,setWidth]=useState(720)
  const chart=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const el=chart.current
    if(!el)return
    const observer=new ResizeObserver(([entry])=>setWidth(Math.max(160,Math.round(entry.contentRect.width))))
    observer.observe(el)
    return()=>observer.disconnect()
  },[])
  const shown=series.map(s=>!hidden.includes(s.label))
  const data=rows.map(r=>({...r,values:percent?r.values.map(v=>v/(r.values.reduce((a,b)=>a+b,0)||1)*100):r.values}))
  const max0=Math.max(1,...data.flatMap(r=>r.values)), step=max0<=4?1:max0<=20?Math.ceil(max0/4):Math.ceil(max0/20)*5, suffix=percent?'%':unit
  const max=percent?100:step*4, ticks=Array.from({length:5},(_,i)=>max*i/4)
  const w=width, left=43, right=12, top=annotations&&width>=540?34:17, bottom=27, plot=w-left-right
  const x=(i:number)=>left+i*plot/Math.max(1,data.length-1), y=(v:number)=>height-bottom-v/max*(height-top-bottom)
  const active=hover===null?null:data[hover]
  const tickCount=Math.min(data.length,Math.max(2,Math.min(7,Math.floor(plot/62))))
  const labels=new Set(Array.from({length:tickCount},(_,i)=>Math.round(i*(data.length-1)/Math.max(1,tickCount-1))))
  return <>
    <div ref={chart} className="relative mt-4 w-full" onMouseLeave={()=>setHover(null)}>
      <p className="sr-only">{data.length} titik data. {series.map((s,j)=>`${s.label}: puncak ${fmt(Math.max(0,...data.map(r=>r.values[j]||0)),suffix?1:0)}${suffix}`).join('; ')}.</p>
      <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" style={{height}} className="block w-full overflow-visible" role="img" aria-label={`Grafik ${series.map(s=>s.label).join(', ')}. Gunakan penggeser untuk membaca nilai per periode.`}>
        <defs>{series.map((s,j)=><linearGradient key={s.label} id={`${id}-${j}`} x2="0%" y2="100%" gradientUnits="objectBoundingBox"><stop stopColor={s.color} stopOpacity=".16"/><stop offset="1" stopColor={s.color} stopOpacity="0"/></linearGradient>)}</defs>
        {ticks.map(v=><g key={v}><path d={`M${left} ${y(v)}H${w-right}`} stroke="var(--line)" strokeDasharray={v?'4 4':undefined}/><text x={left-8} y={y(v)+4} textAnchor="end" fontSize="11" fontFamily="JetBrains Mono,monospace" fill="var(--mute)">{fmt(v)}{suffix}</text></g>)}
        {data.map((r,i)=>labels.has(i)&&<text key={i} x={x(i)} y={height-5} textAnchor={i===0?'start':i===data.length-1?'end':'middle'} fontSize="11" fontFamily="JetBrains Mono,monospace" fill="var(--mute)">{r.label}</text>)}
        {series.map((s,j)=>{
          if(!shown[j]||!data.length)return null
          const line=data.map((r,i)=>`${i?'L':'M'}${x(i)} ${y(r.values[j]||0)}`).join(' ')
          return <g key={s.label}><path d={`${line} L${x(data.length-1)} ${y(0)} L${left} ${y(0)}Z`} fill={`url(#${id}-${j})`}/>{data.length===1?<circle cx={x(0)} cy={y(data[0].values[j]||0)} r="4" fill={s.color}/>:s.dashed?<path d={line} stroke={s.color} fill="none" strokeWidth="2" strokeLinejoin="round" strokeDasharray="6 4"/>:<><path d={line} stroke={s.color} strokeOpacity=".55" fill="none" strokeWidth="1.5"/><path d={line} pathLength="1" strokeDasharray="1" className="animate-trace" stroke={s.color} fill="none" strokeWidth="2" strokeLinejoin="round"/></>}</g>
        })}
        {annotations&&data.map((r,i)=>{if(!r.issue)return null;const j=r.issue.includes('SPKLU')?0:2;return shown[j]&&<g key={i}><path d={`M${x(i)} ${top}V${y(r.values[j])}`} stroke={colors[j]} strokeOpacity=".7" strokeDasharray="3 4"/><circle cx={x(i)} cy={y(r.values[j])} r="4" fill={colors[j]} stroke="white" strokeWidth="1.5"/>{width>=540&&<text x={x(i)+(i>data.length*.66?-6:6)} y={r.issue.includes('Badung')?26:13} textAnchor={i>data.length*.66?'end':'start'} fontSize="11" fontWeight="400" fill="var(--chart-label)">{r.issue}</text>}</g>})}
        {hover!==null&&active&&<g><path d={`M${x(hover)} ${top}V${y(0)}`} stroke="var(--chart-cursor)" strokeDasharray="3 4"/>{series.map((s,j)=>shown[j]&&<circle key={s.label} cx={x(hover)} cy={y(active.values[j]||0)} r="4" fill={s.color} stroke="white" strokeWidth="2"/>)}</g>}
        {data.map((_,i)=>{const cell=plot/Math.max(1,data.length-1), start=Math.max(0,x(i)-cell/2);return <rect key={i} x={start} y={0} width={Math.min(w-start,cell)} height={height} fill="transparent" onPointerEnter={()=>setHover(i)} onClick={()=>setHover(i)}/>})}
      </svg>
      {active&&hover!==null&&<div role="status" className="pointer-events-none absolute top-8 z-10 min-w-32 rounded-xl border border-line bg-white p-3 text-xs" style={x(hover)/w>.55?{right:`${(1-x(hover)/w)*100+2}%`}:{left:`${x(hover)/w*100+2}%`}}><strong>{active.label}</strong>{active.issue&&<p className="max-w-35 text-mute">{active.issue}</p>}{series.map((s,j)=>shown[j]&&<div key={s.label} className="mt-1 flex justify-between gap-4"><span>{s.label}</span><span className="font-mono">{fmt(active.values[j]||0,suffix?1:0)}{suffix}</span></div>)}</div>}
      {data.length>1&&<input type="range" aria-label="Titik data grafik" min={0} max={data.length-1} value={hover??0} onChange={e=>setHover(+e.target.value)} onFocus={()=>setHover(0)} onBlur={()=>setHover(null)} className="sr-only focus:not-sr-only focus:absolute focus:bottom-0 focus:left-12 focus:w-2/3"/>}
    </div>
    {annotations&&width<540&&<div className="mt-1 flex flex-wrap gap-x-3">{data.map((r,i)=>r.issue&&<button key={r.issue} type="button" aria-pressed={hover===i} onClick={()=>setHover(hover===i?null:i)} className="min-h-10 rounded-full px-2 text-left text-xs text-mute hover:bg-fog">{r.issue}</button>)}</div>}
    <div className="mt-2 flex flex-wrap gap-1">{series.map((s,j)=><button key={s.label} type="button" aria-pressed={shown[j]} onClick={()=>setHidden(h=>h.includes(s.label)?h.filter(k=>k!==s.label):[...h,s.label])} className={`flex min-h-10 items-center gap-2 rounded-full px-3 text-[13px] hover:bg-fog ${shown[j]?'text-ink':'text-mute line-through'}`}>{s.dashed?<svg aria-hidden="true" width="14" height="8" viewBox="0 0 14 8" className="shrink-0"><path d="M0 4h14" stroke={s.color} strokeWidth="2" strokeDasharray="3 2"/></svg>:<span className="h-2 w-2 rounded-full" style={{background:s.color}}/>}{s.label}</button>)}</div>
  </>
}

export function Stack({values,palette=colors,neg}:{values:number[];palette?:string[];neg?:number}){
  const sum=values.reduce((a,b)=>a+b,0)
  return <div className="flex h-1.5 overflow-hidden rounded-full bg-line" aria-label={values.map(n=>`${sum?Math.round(n/sum*100):0}%`).join(' / ')}>{values.map((v,i)=><span key={i} style={{width:`${sum?v/sum*100:0}%`,backgroundColor:palette[i],backgroundImage:i===neg?'var(--pattern-neg)':undefined}}/>)}</div>
}
export function Thumbnail({kind}:{kind:string}){
  return <svg viewBox="0 0 400 300" role="img" aria-label="Ilustrasi abstrak publikasi TJSL" className="aspect-[4/3] w-full bg-fog grayscale transition duration-200 group-hover:grayscale-0">
    <rect width="400" height="300" fill={`var(--thumb-bg-${kind})`}/>
    <circle cx="290" cy="82" r="41" fill="white"/>
    <path d={kind==='0'?'M0 222 124 99l89 88 67-52 120 90v75H0Z':kind==='1'?'M0 190q70-85 160-30t240-15v155H0Z':'M0 207 76 145l55 36 85-101 184 123v97H0Z'} fill={`var(--thumb-hill-${kind})`}/>
    <path d="M0 249q114-72 206-28t194-24v103H0Z" fill="var(--thumb-sea)"/>
    {Array.from({length:7},(_,i)=><path key={i} d={`M0 ${245+i*8} Q112 ${169+i*9} 206 ${218+i*8} T400 ${191+i*8}`} stroke="white" strokeOpacity=".5" fill="none"/>)}
    <rect x="17" y="17" width="366" height="266" fill="none" stroke="white" strokeOpacity=".72"/>
  </svg>
}
