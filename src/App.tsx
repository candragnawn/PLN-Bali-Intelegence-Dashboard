import { useEffect, useRef, useState, type ReactNode } from 'react'
import { archive, articles, at, categories, colors, daily, dateLabel, distribution, fmt, index, issues, mean, mentions, period, posts, regions, sentiments, type CrisisIssue, type PipelineRun, type Platform } from './data'
import { BaliMap, BrandMark, Icon, LineChart, Spark, Stack, Thumbnail } from './visuals'
import { TokensPage } from './tokens'
import { black, Empty, Executive, MediaView, names, pill, Segment, Select, sentSeries, SentimentView, Severity, Social, tag, Tone, type Detail, type RunEntry } from './views'

const tabs=['Executive Overview','Sentimen & Isu Publik','Performa TJSL & Medsos','Kliping Media & Pipeline']
const slugs=['ringkasan','sentimen','tjsl','media-pipeline']
const sectionMeta=[
  ['EXECUTIVE SUMMARY','Tren Reputasi &','Distribusi Isu','Pantau kesehatan reputasi, topik utama, dan isu yang membutuhkan perhatian Humas.'],
  ['PUBLIC SENTIMENT','Analisis Komentar &','Klaster Isu','Telusuri sentimen publik hingga ke percakapan yang membentuknya.'],
  ['TJSL & SOCIAL KPI','Efektivitas Publikasi','TJSL vs Konten Layanan','Bandingkan engagement, temukan waktu publikasi terbaik, dan tinjau konten unggulan.'],
  ['DATA ENGINEERING','Arsitektur Pipeline &','Kliping Media Lokal','Tinjau kesehatan alur data dan liputan media lokal dalam satu tempat.'],
]
const sources=['Semua Sumber','Instagram','Portal Berita Bali','TikTok & YouTube']
const reportSections=['Ringkasan KPI','Tren Sentimen','Distribusi Isu','Daftar Pantau Krisis','Performa TJSL','Kliping Media','Status Pipeline']
const baseRuns:RunEntry[]=Array.from({length:7},(_,i)=>({id:`run-${i}`,time:`${dateLabel(at(i))} · 06:00`,duration:i===4?'2m 08s':`4m ${[12,7,18,9,0,21,15][i].toString().padStart(2,'0')}s`,status:i===4?'Gagal':'Berhasil',note:i===4?'Retry berhasil':'Batch harian'}))
const wita=(d:Date)=>new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Makassar'}).format(d).replace('.',':')
const delta=(n:number,unit='%',digits=0)=>`${n>0?'+':n<0?'−':''}${fmt(Math.abs(n),digits)}${unit}`
const relDelta=(now:number,prev:number)=>prev?(now-prev)/prev*100:null
const currentTab=()=>Math.max(0,slugs.indexOf(window.location.hash.slice(1)))
const isTokens=()=>window.location.hash.slice(1)==='design-tokens'
type Theme='pln'|'mono'
const themeLabels=['PLN','Monokrom']
const currentTheme=():Theme=>document.documentElement.dataset.theme==='mono'?'mono':'pln'
type Modal='export'|'model'|'filters'|'states'

function CountUp({value}:{value:string}){
  const [intro,setIntro]=useState(true),[fraction,setFraction]=useState(1)
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    let frame=0
    const start=performance.now()
    const update=(time:number)=>{
      const t=Math.min(1,(time-start)/470)
      setFraction(.76+.24*(1-(1-t)**3))
      if(t<1)frame=requestAnimationFrame(update)
      else setIntro(false)
    }
    frame=requestAnimationFrame(update)
    return()=>cancelAnimationFrame(frame)
  },[])
  const n=Number(value.replaceAll('.','').replace(',','.').replace('%',''))
  const digits=value.includes(',')?value.split(',')[1].replace('%','').length:0
  return <><span className="sr-only">{value}</span><span aria-hidden="true">{intro&&Number.isFinite(n)&&fraction<1?`${fmt(n*fraction,digits)}${value.endsWith('%')?'%':''}`:value}</span></>
}

function Dialog({title,children,onClose,drawer=false,wide=false}:{title:string;children:ReactNode;onClose:()=>void;drawer?:boolean;wide?:boolean}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const node=ref.current;if(!node)return;const previous=document.activeElement as HTMLElement|null;node.showModal();const overflow=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{node.close();document.body.style.overflow=overflow;previous?.focus({preventScroll:true})}},[])
  return <dialog ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} className={`fixed max-h-[calc(100dvh-24px)] overflow-auto bg-white text-ink ${drawer?'inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-[min(480px,100vw)] max-w-none border-l border-line':'inset-0 m-auto w-[calc(100%-24px)] rounded-[24px] border border-line '+(wide?'max-w-[640px]':'max-w-[475px]')}`}><div className="relative animate-enter p-5 sm:p-7"><button aria-label="Tutup" autoFocus onClick={onClose} className={`${pill} absolute top-4 right-4 w-11 px-0`}><Icon name="close"/></button>{children}</div></dialog>
}

function Kpi({name,icon,value,unit,sub,change,positive,values,color,loading,danger,accent}:{name:string;icon:string;value:string;unit?:string;sub:string;change:string;positive?:boolean;values:number[];color?:string;loading:boolean;danger?:boolean;accent?:boolean}){
  return <div className={`group relative min-w-0 rounded-2xl border border-white/10 bg-white/[.04] p-3.5 transition hover:border-white/30 sm:p-[18px] xl:p-5 ${accent?'shadow-[inset_0_2px_0_0_var(--kpi-accent)]':''}`}>
    <div className="flex min-h-7 items-center gap-2 text-sm leading-snug font-medium text-hero-fg-2"><Icon name={icon} size={16} className={danger?'text-alert-on-dark':'text-hero-fg-4'}/>{name}</div>
    <div className="relative">
      {loading&&<div aria-label="Memuat KPI" className="absolute inset-0 mt-1 animate-pulse rounded-lg bg-white/10"/>}
      <div className={loading?'invisible':''}><div className="mt-2 flex items-baseline gap-1.5 whitespace-nowrap tabular-nums"><span className="font-mono text-[clamp(22px,3.05vw,44px)] leading-[1.2] tracking-[-.075em]"><CountUp value={value}/></span>{unit&&<span className="font-mono text-sm text-hero-fg-4">{unit}</span>}</div>
      <div className="relative mt-2 min-h-[51px]"><div className="flex min-h-8 items-center justify-between gap-1.5"><span title="Dibandingkan dengan periode sebelumnya" className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-mono text-xs ${positive===true?'bg-pos/15 text-pos-on-dark':positive===false?'bg-neg/15 text-neg-on-dark':'bg-white/10 text-hero-fg-2'}`}>{change.startsWith('● ')&&<span className="size-1.5 shrink-0 animate-pulse rounded-full bg-current"/>}{change.replace(/^● /,'')}</span><div className="hidden min-w-0 shrink sm:block"><Spark values={values} color={color}/></div></div><p className="mt-1 text-sm leading-snug text-hero-fg-3">{sub}</p></div></div>
    </div>
  </div>
}

export default function App() {
  const [tab,setTab]=useState(currentTab),[days,setDays]=useState(30),[source,setSource]=useState(sources[0]),[region,setRegion]=useState('Seluruh Bali'),[topic,setTopic]=useState('Semua Topik')
  const [loading,setLoading]=useState(false),[modal,setModal]=useState<Modal|null>(null),[detail,setDetail]=useState<Detail|null>(null)
  const [handled,setHandled]=useState<string[]>([]),[feedback,setFeedback]=useState<string[]>([]),[toast,setToast]=useState('')
  const [sections,setSections]=useState(reportSections.slice(0,5)),[format,setFormat]=useState('PDF'),[exporting,setExporting]=useState(false)
  const [progress,setProgress]=useState(-1),[runs,setRuns]=useState(baseRuns),[failure,setFailure]=useState(false),[injectFailure,setInjectFailure]=useState(false),[demoEmpty,setDemoEmpty]=useState(false),[lastRun,setLastRun]=useState('06:00')
  const [executions,setExecutions]=useState(0),[failures,setFailures]=useState(0),[stuck,setStuck]=useState(false)
  const [resetVersion,setResetVersion]=useState(0)
  const [onTokens,setOnTokens]=useState(isTokens),[theme,setThemeState]=useState<Theme>(currentTheme)
  const filterTimer=useRef<number>(0), toastTimer=useRef<number>(0), main=useRef<HTMLElement>(null), filterAnchor=useRef<HTMLDivElement>(null)
  useEffect(()=>{const update=()=>{setTab(currentTab());setOnTokens(isTokens())};window.addEventListener('hashchange',update);window.addEventListener('popstate',update);return()=>{window.removeEventListener('hashchange',update);window.removeEventListener('popstate',update)}},[])
  useEffect(()=>{const target=filterAnchor.current;if(!target)return;const observer=new IntersectionObserver(([e])=>setStuck(!e.isIntersecting&&e.boundingClientRect.top<0),{threshold:0});observer.observe(target);return()=>observer.disconnect()},[])
  useEffect(()=>()=>{window.clearTimeout(filterTimer.current);window.clearTimeout(toastTimer.current)},[])
  const flash=()=>{window.clearTimeout(filterTimer.current);setLoading(true);filterTimer.current=window.setTimeout(()=>setLoading(false),400)}
  const notify=(s:string)=>{setToast(s);window.clearTimeout(toastTimer.current);toastTimer.current=window.setTimeout(()=>setToast(''),3400)}
  const reset=()=>{setDays(30);setSource(sources[0]);setRegion('Seluruh Bali');setTopic('Semua Topik');setResetVersion(v=>v+1);setDemoEmpty(false);flash()}
  const go=(i:number,scroll=false)=>{setTab(i);setOnTokens(false);if(window.location.hash!==`#${slugs[i]}`)window.history.pushState(null,'',`#${slugs[i]}`);if(scroll)requestAnimationFrame(()=>main.current?.scrollIntoView({block:'start'}))}
  const setTheme=(label:string)=>{const t:Theme=label==='Monokrom'?'mono':'pln';document.documentElement.dataset.theme=t;setThemeState(t)}
  const openTokens=()=>{if(window.location.hash!=='#design-tokens')window.history.pushState(null,'','#design-tokens');setOnTokens(true);window.scrollTo({top:0,behavior:'auto'})}
  const closeTokens=()=>{go(tab);window.scrollTo({top:0,behavior:'auto'})}
  const matchPlatform=(p:Platform)=>source===sources[0]||source===sources[1]&&p==='Instagram'||source===sources[2]&&p==='News'||source===sources[3]&&(p==='TikTok'||p==='YouTube')
  const matchRegion=(r:string)=>region==='Seluruh Bali'||r===region
  const matches=(r:{region:string;age:number},offset=0)=>!demoEmpty&&r.age>=offset&&r.age<offset+days&&matchRegion(r.region)
  const rows=mentions.filter(r=>matches(r)&&matchPlatform(r.platform))
  const prior=[...mentions,...archive.mentions].filter(r=>matches(r,days)&&matchPlatform(r.platform))
  const visiblePosts=posts.filter(r=>matches(r)&&matchPlatform(r.platform))
  const previousPosts=[...posts,...archive.posts].filter(r=>matches(r,days)&&matchPlatform(r.platform))
  const visibleArticles=articles.filter(r=>matches(r)&&matchPlatform('News'))
  const watch=issues.map(i=>({...i,status:handled.includes(i.id)?'Ditangani' as const:i.status,mentions:rows.filter(r=>r.issue===i.id).length,trendDelta:rows.filter(r=>r.issue===i.id).length-prior.filter(r=>r.issue===i.id).length})).filter(i=>i.mentions)
  const active=watch.filter(i=>i.status!=='Ditangani').length
  const activePrior=issues.filter(i=>i.status!=='Ditangani'&&!handled.includes(i.id)&&prior.some(r=>r.issue===i.id)).length
  const stat=index(rows), statDiff=rows.length&&prior.length?stat-index(prior):null
  const newsCount=rows.filter(r=>r.platform==='News').length, mentionsDiff=relDelta(rows.length,prior.length)
  const engagement=(p:typeof posts)=>mean(p.filter(x=>x.category===categories[0]).map(x=>x.engagementRate))
  const tjsl=engagement(visiblePosts), tjslDelta=relDelta(tjsl,engagement(previousPosts)), regular=mean(visiblePosts.filter(x=>x.category!==categories[0]).map(x=>x.engagementRate))
  const buckets=daily(days,rows), sample=buckets.slice(-14)
  const docs=rows.length+visibleArticles.length, raw=Math.round(docs*1.139), success=(124+executions)/(125+executions+failures)*100
  const stages:PipelineRun[]=(['Bronze','Silver','Gold'] as const).map((stage,i)=>({stage,docs:i===0?raw:docs,status:failure&&i===1?'Gagal':'Berhasil',lastRun:`${dateLabel(at(0))} · ${lastRun} WITA`,durationSec:[82,96,74][i]}))
  const newFilter=(action:()=>void)=>{action();flash()}
  const handleIssue=(i:CrisisIssue)=>{setHandled(h=>h.includes(i.id)?h:[...h,i.id]);notify('Isu ditandai telah ditangani')}
  const runPipeline=()=>{
    if(progress>=0)return
    const willFail=injectFailure
    setInjectFailure(false);setFailure(false);setProgress(12)
    window.setTimeout(()=>setProgress(41),400)
    if(willFail)window.setTimeout(()=>{setFailure(true);setFailures(n=>n+1);setRuns(r=>[{id:`fail-${Date.now()}`,time:`${dateLabel(at(0))} · ${wita(new Date())}`,duration:'2m 08s',status:'Gagal',note:'Retry otomatis'},...r].slice(0,7))},750)
    window.setTimeout(()=>setProgress(72),willFail?2000:900)
    window.setTimeout(()=>setProgress(100),willFail?2350:1250)
    window.setTimeout(()=>{const time=wita(new Date());setLastRun(time);setRuns(r=>[{id:`new-${Date.now()}`,time:`${dateLabel(at(0))} · ${time}`,duration:'4m 12s',status:'Berhasil',note:willFail?'Retry berhasil':'Run demo'},...r].slice(0,7));setExecutions(n=>n+1);setFailure(false);setProgress(-1);notify('Pipeline selesai')},willFail?2650:1580)
  }
  const filterControls=<><div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Rentang waktu">{[7,30,90].map(d=><button key={d} aria-pressed={d===days} onClick={()=>newFilter(()=>setDays(d))} className={`${d===days?black:pill} px-3.5`}>{d} Hari</button>)}</div><span className="hidden h-6 w-px shrink-0 bg-line xl:block"/><div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Sumber">{sources.map(s=><button key={s} aria-pressed={s===source} onClick={()=>newFilter(()=>setSource(s))} className={`${s===source?black:pill} px-3.5`}>{s}</button>)}</div><span className="hidden h-6 w-px shrink-0 bg-line xl:block"/><Select label="Wilayah" value={region} items={['Seluruh Bali',...regions]} onChange={v=>newFilter(()=>setRegion(v))}/></>
  const title=sectionMeta[tab]
  const close=()=>{if(!exporting){setModal(null);setDetail(null)}}
  const summary=[
    `${fmt(rows.length)} mentions · indeks ${rows.length?fmt(stat,1):'—'}`,
    distribution(rows).map((n,i)=>`${sentiments[i]} ${n}`).join(' · '),
    `${new Set(rows.map(r=>r.topic)).size} topik terpantau`,
    `${active} isu aktif · ${watch.length} isu terpantau`,
    `${visiblePosts.length} publikasi · ${tjsl?fmt(tjsl,2)+'%':'—'} engagement TJSL`,
    `${visibleArticles.length} artikel dari ${new Set(visibleArticles.map(a=>a.outlet)).size} media`,
    `${docs} dokumen · ${fmt(success,1)}% keberhasilan historis`,
  ]
  return <>
    {onTokens&&<TokensPage theme={theme} setTheme={setTheme} onBack={closeTokens}/>}
    <div hidden={onTokens} className="min-h-screen bg-white" id="top">
    <div className="px-3 pt-3 sm:px-4 sm:pt-4">
      <header className="relative isolate mx-auto overflow-hidden rounded-[26px] bg-hero text-white sm:rounded-[32px]">
        <div aria-hidden="true" className="hero-ambient pointer-events-none absolute inset-0 -z-20"/>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-15 mix-blend-soft-light"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#grain)"/></svg>
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 xl:px-12">
          <div className="flex min-h-[74px] flex-wrap items-center gap-x-5 border-b border-white/13 pt-2 md:pt-0 xl:gap-x-6">
            <a href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}} className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-md text-base font-semibold tracking-[-.035em]"><span className="grid size-8 place-items-center rounded-[9px] border border-white/25 bg-white/10"><BrandMark/></span>PLN UID Bali</a>
            <span className="hidden h-px w-7 bg-white/30 xl:block 2xl:w-12"/>
            <nav aria-label="Bagian dashboard" className="order-last flex w-full min-w-0 items-center gap-5 overflow-x-auto pr-1 md:order-none md:w-auto md:flex-1 md:pr-[145px] xl:gap-6 [scrollbar-width:none]">
              <div role="tablist" className="flex items-center gap-5 xl:gap-6">{tabs.map((t,i)=><button key={t} id={`tab-${i}`} role="tab" aria-selected={tab===i} aria-controls={`panel-${i}`} tabIndex={tab===i?0:-1} onKeyDown={e=>{const n=e.key==='ArrowRight'?(i+1)%4:e.key==='ArrowLeft'?(i+3)%4:e.key==='Home'?0:e.key==='End'?3:-1;if(n>=0){e.preventDefault();go(n);document.getElementById(`tab-${n}`)?.focus()}}} onClick={()=>go(i)} className={`relative min-h-12 shrink-0 whitespace-nowrap rounded-sm py-2 text-sm transition ${tab===i?'text-white after:absolute after:inset-x-0 after:bottom-[5px] after:h-px after:bg-tab-underline':'text-hero-fg-3 hover:text-white'}`}>{t}</button>)}</div>
            </nav>
          </div>
          <div className="relative grid min-w-0 items-center gap-0 py-9 md:min-h-[308px] md:grid-cols-[1.35fr_1fr] md:py-8 xl:min-h-[319px]">
            <div className="relative z-10 min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.045] px-3 py-1.5 font-mono text-xs tracking-[.075em] text-hero-fg-2"><span className="size-1.5 animate-soft-pulse rounded-full bg-live ring-4 ring-live/15"/>LIVE <span aria-hidden="true" className="text-hero-fg-4">·</span> DAILY BATCH</div>
              <h1 className="mt-4 text-[clamp(33px,4.25vw,56px)] leading-[1.08] font-light tracking-[-.02em]">Humas Intelligence &amp;<br/><em className="font-extralight text-white">Reputasi Publik Bali</em></h1>
              <p className="mt-4 max-w-[620px] font-mono text-sm leading-[1.7] text-hero-fg-3">Automated Big Data ETL Pipeline <span aria-hidden="true">·</span> IndoBERT Sentiment Engine<br/><span className="text-hero-fg-4">Sinkronisasi terakhir: Hari ini, {executions?lastRun:'08:00'} WITA</span></p>
              <div className="mt-5 flex flex-wrap gap-2.5"><button className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink hover:bg-hero-btn" onClick={()=>{go(0);requestAnimationFrame(()=>document.getElementById('watchlist')?.scrollIntoView({block:'start'}))}}>Lihat Crisis Alerts<Icon name="arrow" size={16}/></button><button className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-medium text-white hover:border-white/65" aria-haspopup="dialog" onClick={()=>setModal('model')}><Icon name="info" size={15}/>Tentang Model</button></div>
            </div>
            <div className="relative hidden min-w-0 items-center justify-end md:flex"><div className="relative w-full max-w-[510px] px-2"><BaliMap/><div aria-hidden="true" className="absolute right-[8%] bottom-[2%] flex items-center gap-2 font-mono text-xs tracking-[.08em] text-hero-fg-4"><Icon name="globe" size={13}/> 08°24′ S / 115°11′ E</div></div></div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pb-5 sm:gap-3 sm:pb-7 lg:grid-cols-4 xl:gap-4">
            <Kpi icon="pulse" name="Public Sentiment Index" value={rows.length?fmt(stat,1):'—'} unit="/ 100" sub="Indeks reputasi publik" change={statDiff===null?'Tanpa pembanding':`${statDiff>=0?'↗':'↘'} ${delta(statDiff,' poin',1)}`} positive={statDiff===null?undefined:statDiff>=0} values={sample.map(b=>{const s=b.values.reduce((a,v)=>a+v,0);return s?(b.values[0]+b.values[1]*.5)/s*100:0})} color="var(--spark-sentiment)" loading={loading}/>
            <Kpi icon="layers" name="Total Mentions" value={fmt(rows.length)} sub={`Berita ${fmt(newsCount)} · Medsos ${fmt(rows.length-newsCount)}`} change={mentionsDiff===null?'Tanpa pembanding':`${mentionsDiff>=0?'↗':'↘'} ${delta(mentionsDiff,'%',1)}`} values={sample.map(b=>b.values.reduce((a,v)=>a+v,0))} color="var(--spark-volume)" loading={loading}/>
            {tab===3?<><Kpi icon="file" name="Docs Processed" value={fmt(docs)} sub="Mention & artikel terklasifikasi" change={`${fmt(raw-docs)} duplikat`} values={sample.map(b=>b.values.reduce((a,v)=>a+v,0))} color="var(--spark-docs)" loading={loading}/><Kpi icon="pulse" name="Pipeline Success Rate" value={`${fmt(success,1)}%`} sub="Keberhasilan historis batch" change={delta(success-99.2,' poin',1)} values={[95,96,96,98,98,success]} color="var(--spark-success)" loading={loading}/></>:<>
            <Kpi icon="bars" name="TJSL Engagement Rate" value={tjsl?`${fmt(tjsl,2)}%`:'—'} sub={tjsl&&regular?`${fmt(tjsl/regular,1)}× dibanding konten reguler`:'Rata-rata publikasi TJSL'} change={tjslDelta===null?'Tanpa pembanding':`${tjslDelta>=0?'↗':'↘'} ${delta(tjslDelta,'%',1)}`} positive={tjslDelta===null?undefined:tjslDelta>=0} values={Array.from({length:12},(_,i)=>mean(visiblePosts.filter(p=>p.category===categories[0]&&Math.floor(p.age*12/days)===11-i).map(p=>p.engagementRate)))} color="var(--spark-tjsl)" accent loading={loading}/>
            <Kpi icon="alert" name="Active Crisis Alerts" value={String(active)} unit="Isu" sub={active?'Perlu perhatian Humas':'Tidak ada isu aktif'} change={active?`● ${delta(active-activePrior,' isu')}`:`${delta(active-activePrior,' isu')}`} positive={active?false:undefined} values={sample.map(b=>rows.filter(r=>r.age===b.age&&watch.some(i=>i.id===r.issue&&i.status!=='Ditangani')).length)} color={active?'var(--alert-on-dark)':'var(--hero-fg-4)'} danger={active>0} loading={loading}/></>}
          </div>
        </div>
      </header>
    </div>
    <button aria-haspopup="dialog" onClick={()=>setModal('export')} className="fixed top-5 right-5 z-50 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink shadow-[0_2px_12px_rgba(0,0,0,.18)] ring-1 ring-black/10 hover:bg-fog sm:top-6 sm:right-6"><span className="hidden sm:inline">Export Report</span><span className="sm:hidden">Ekspor</span><Icon name="upRight" size={16} className="text-link-strong"/></button>
    <div ref={filterAnchor} className="h-px"/>
    <div className="sticky top-0 z-30 border-b border-line bg-white/94 backdrop-blur-md">
      <div className={`mx-auto flex min-h-[70px] max-w-[1432px] flex-wrap items-center justify-between gap-2 px-5 py-2.5 sm:px-8 xl:px-12 ${stuck?'max-sm:pr-[103px] sm:pr-[168px]':''}`}>
        <div className={`hidden flex-1 flex-wrap items-center gap-2 xl:gap-3 ${stuck?'min-[1440px]:flex':'xl:flex'}`}>{filterControls}</div>
        <button onClick={()=>setModal('filters')} aria-haspopup="dialog" className={`${pill} ${stuck?'min-[1440px]:hidden':'xl:hidden'}`}><Icon name="filter" size={17}/>Filter</button>
        <div className="ml-auto flex min-h-11 flex-wrap items-center gap-1 sm:gap-2"><button onClick={reset} className={`min-h-11 rounded-full px-2 text-sm font-medium text-link hover:bg-fog hover:text-link-strong ${stuck?'max-sm:hidden':''}`}>Reset Filter</button><span aria-live="polite" className="whitespace-nowrap rounded-full bg-fog px-2.5 py-1.5 font-mono text-xs text-mute">{loading?'Memuat…':`${fmt(rows.length)} mentions`}</span></div>
      </div>
    </div>
    <main ref={main} className="mx-auto min-h-[500px] max-w-[1432px] scroll-mt-32 px-5 pt-10 pb-20 sm:px-8 sm:pt-[50px] xl:px-12">
      <div className="relative mb-6 flex items-end justify-between gap-4 sm:mb-7">
        <div key={tab} className="animate-enter"><span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 font-mono text-xs tracking-[.075em] text-ink shadow-[0_4px_10px_rgba(0,0,0,.05)] ring-4 ring-inset ring-white"><span className="size-1.5 rounded-full bg-brand"/>{title[0]}</span><h2 className="mt-3.5 text-[clamp(29px,3.3vw,40px)] leading-[1.1] font-normal tracking-[-.047em]">{title[1]} <em className="font-extralight text-accent">{title[2]}</em></h2><p className="mt-2.5 text-[15px] leading-relaxed text-mute">{title[3]}</p></div>
        <div className="mb-1 hidden shrink-0 items-center gap-2 font-mono text-xs text-mute lg:flex"><Icon name="calendar" size={15}/>{period(days)}</div>
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} aria-busy={loading} className="relative">
        {loading&&<div aria-label="Memuat data" className="absolute inset-0 z-10 grid content-start gap-6 bg-white lg:grid-cols-[1.78fr_1fr]"><div className="h-80 animate-pulse rounded-2xl border border-line bg-fog"/><div className="h-80 animate-pulse rounded-2xl border border-line bg-fog"/></div>}
        <div key={`${tab}-${resetVersion}`} className={`${tab>0?'animate-enter':''} ${loading?'invisible':''}`}>
          {demoEmpty?<Empty reset={reset}/>:tab===0?<Executive rows={rows} posts={visiblePosts} days={days} issues={watch} topicClick={v=>{setTopic(v);go(1,true)}} open={setDetail} reset={reset} notify={notify}/>:tab===1?<SentimentView rows={rows} topic={topic} setTopic={setTopic} open={setDetail} reset={reset}/>:tab===2?<Social posts={visiblePosts} days={days} open={setDetail} reset={reset}/>:<MediaView articles={visibleArticles} stages={stages} runs={runs} progress={progress} failed={failure} onRun={runPipeline} open={setDetail} reset={reset}/>}
        </div>
      </div>
    </main>
    <footer className="border-t border-line"><div className="mx-auto grid max-w-[1432px] gap-2 px-5 py-5 text-sm text-mute sm:px-8 lg:grid-cols-3 lg:items-center xl:px-12"><p>PLN UID Bali — Divisi Humas · Prototype PKL</p><p className="lg:text-center">Data demo untuk keperluan prototipe</p><div className="flex flex-wrap items-center gap-2 lg:justify-end"><span>Tema:</span><Segment label="Tema warna" items={themeLabels} value={theme==='mono'?'Monokrom':'PLN'} onChange={setTheme}/><button className="min-h-11 rounded-full px-2 text-link hover:bg-fog" onClick={openTokens}>Design Tokens</button><button className="min-h-11 rounded-full px-2 text-link hover:bg-fog" onClick={()=>setModal('states')}>Status Demo</button><button className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 font-medium text-link-strong hover:bg-fog" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>Kembali ke atas <Icon name="upRight" size={15}/></button></div></div></footer>
    {toast&&<div role="status" className="fixed right-4 bottom-4 z-[70] flex max-w-[calc(100%-32px)] animate-enter items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-white ring-1 ring-white/20"><Icon name="check" size={18} className="text-pos-on-dark"/>{toast}<button aria-label="Tutup notifikasi" onClick={()=>setToast('')} className="grid size-11 place-items-center rounded-full hover:bg-white/15"><Icon name="close" size={16}/></button></div>}
    {modal==='filters'&&<Dialog title="Filter dashboard" onClose={close}><h2 className="mb-5 pr-12 text-3xl tracking-tight">Filter dashboard</h2><div className="flex flex-col items-start gap-3">{filterControls}</div><div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4"><button className={pill} onClick={reset}>Reset Filter</button><button className={black} onClick={close}>Lihat {fmt(rows.length)} mentions</button></div></Dialog>}
    {modal==='states'&&<Dialog title="Status demo" onClose={close}><h2 className="mb-2 pr-12 text-3xl tracking-tight">Status Demo</h2><p className="text-sm leading-relaxed text-mute">Uji tampilan kosong, pemuatan data, dan penanganan kegagalan pipeline.</p><div className="mt-5 flex flex-wrap gap-2"><button className={pill} onClick={()=>{setDemoEmpty(!demoEmpty);flash();close();go(tab,true)}}>{demoEmpty?'Pulihkan data':'Tampilkan data kosong'}</button><button className={pill} onClick={()=>{flash();close();go(tab,true)}}>Simulasikan pemuatan</button><button className={pill} disabled={progress>=0} onClick={()=>{setInjectFailure(true);setDemoEmpty(false);close();go(3,true);notify('Run berikutnya akan menguji kegagalan Silver')}}>Uji kegagalan pipeline</button></div></Dialog>}
    {modal==='model'&&<Dialog title="Tentang model IndoBERT" onClose={close}><span className={`${tag} font-mono`}>MODEL TRANSPARENCY</span><h2 className="mt-3 pr-9 text-3xl tracking-tight">Tentang Model</h2><p className="mt-2 text-sm text-mute">IndoBERT Base P2 · Sentimen Bahasa Indonesia · v1.3</p><div className="my-5 grid grid-cols-2 gap-3 rounded-2xl border border-line p-4"><div><p className="text-sm text-mute">Akurasi validasi</p><strong className="font-mono text-2xl font-normal">84,7%</strong></div><div><p className="text-sm text-mute">Label manual</p><strong className="font-mono text-2xl font-normal">200</strong></div></div><p className="mb-2 text-sm font-medium">Ringkasan matriks validasi · demo</p><table className="w-full text-left text-sm"><thead className="text-mute"><tr>{['Aktual','Positif','Netral','Negatif'].map(v=><th className="py-2 font-medium" key={v}>{v}</th>)}</tr></thead><tbody>{[[91,8,3],[6,52,4],[2,8,26]].map((r,i)=><tr className="border-t border-line" key={i}><th className="py-2 font-medium">{sentiments[i]}</th>{r.map((v,j)=><td key={j} className="font-mono">{v}</td>)}</tr>)}</tbody></table><p className="mt-4 text-sm text-mute">Presisi: Positif 92% · Netral 76% · Negatif 79%. Pelatihan ulang terakhir: {dateLabel(at(18),true)}.</p><p className="mt-3 rounded-xl bg-fog p-3 text-sm leading-relaxed text-mute">Prediksi bersifat otomatis; verifikasi manual direkomendasikan untuk isu kritis.</p></Dialog>}
    {modal==='export'&&<Dialog title="Laporan Eksekutif Bulanan Humas" onClose={close} wide><span className={`${tag} font-mono`}>EKSPOR LAPORAN</span><h2 className="mt-3 pr-12 text-[34px] leading-tight tracking-[-.05em]">Laporan Eksekutif <em className="font-extralight text-accent">Bulanan Humas</em></h2><p className="mt-2 font-mono text-sm text-mute">Periode: {period(days)}</p><div className="mt-5 grid gap-5 sm:grid-cols-[1fr_1.02fr]"><div className="space-y-1">{reportSections.map(s=><label key={s} className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg border border-line px-3 text-sm hover:bg-fog">{s}<input type="checkbox" checked={sections.includes(s)} onChange={()=>setSections(v=>v.includes(s)?v.filter(t=>t!==s):[...v,s])} className="size-5 accent-selected"/></label>)}<div className="pt-3"><Segment label="Format laporan" items={['PDF','CSV']} value={format} onChange={setFormat}/></div></div><div className="min-w-0 rounded-2xl border border-line bg-fog p-3"><p className="mb-2 font-mono text-xs text-mute">PRATINJAU · {format}</p><div className="min-h-[255px] rounded-lg border border-line bg-white p-3"><span className="font-mono text-xs text-mute">PLN UID BALI</span><h3 className="mt-1 font-semibold">Laporan Humas</h3><p className="mt-1 text-sm text-mute">{days} hari · {region}</p>{sections.length?<ol className="mt-3 space-y-2">{reportSections.map((s,i)=>sections.includes(s)&&<li key={s} className="border-t border-line pt-2 text-sm"><b className="font-medium">{s}</b><p className="text-mute">{summary[i]}</p></li>)}</ol>:<p className="mt-4 text-sm text-mute">Pilih bagian untuk melihat pratinjau.</p>}</div></div></div><div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4"><span className="text-sm text-mute">Ekspor simulasi · tidak membuat file</span><div className="flex gap-2"><button disabled={exporting} className={pill} onClick={close}>Batal</button><button disabled={exporting||!sections.length} className={black} onClick={()=>{setExporting(true);window.setTimeout(()=>{setExporting(false);setModal(null);notify('Laporan berhasil dibuat (simulasi)')},650)}}>{exporting?'Membuat…':'Unduh Laporan'}<Icon name="arrow" size={16}/></button></div></div></Dialog>}
    {detail&&<Dialog title="Detail data" onClose={close} drawer>
      <span className={`${tag} font-mono`}>{detail.kind==='issue'?'DETAIL ISU':detail.kind==='mention'?'DETAIL KOMENTAR':detail.kind==='post'?'DETAIL PUBLIKASI':'DETAIL KLIPING'}</span>
      {detail.kind==='issue'&&(()=>{const i=detail.item, list=rows.filter(r=>r.issue===i.id), status=handled.includes(i.id)?'Ditangani':i.status;return <><h2 className="mt-4 pr-5 text-3xl leading-tight tracking-[-.045em]">{i.title}</h2><div className="my-4 flex flex-wrap gap-2"><Severity value={i.severity}/><span className={tag}>{i.region}</span><span className={tag}>{status}</span></div><div className="rounded-xl border border-line p-4"><h3 className="font-medium">Tren Isu · {list.length} mentions</h3><LineChart rows={daily(days,list)} series={sentSeries} height={145}/></div><h3 className="mt-6 font-semibold">Respons yang disarankan</h3><p className="mt-2 text-[15px] leading-relaxed text-mute">{i.suggestedAction}</p><h3 className="mt-6 font-semibold">Sampel percakapan</h3><div className="mt-2 divide-y divide-line">{list.slice(0,3).map(m=><blockquote key={m.id} className="py-3 text-sm"><span className="font-mono text-mute">{m.author} · {names[m.platform]}</span><p className="mt-1">{m.text}</p></blockquote>)}</div><button className={`${black} mt-5`} disabled={status==='Ditangani'} onClick={()=>handleIssue(i)}><Icon name="check" size={16}/>{status==='Ditangani'?'Sudah Ditangani':'Tandai Ditangani'}</button></>})()}
      {detail.kind==='mention'&&(()=>{const m=detail.item, match=m.tags.find(t=>t!=='#PLNBali'&&m.text.toLowerCase().includes(t.toLowerCase())), start=match?m.text.toLowerCase().indexOf(match.toLowerCase()):-1;return <><h2 className="mt-4 text-3xl tracking-tight">{m.author}</h2><p className="mt-2 text-sm text-mute">{names[m.platform]} · {dateLabel(m.createdAt,true)} · {m.region}</p><blockquote className="my-5 rounded-xl border border-line bg-fog p-4 text-[15px] leading-relaxed">{start>=0&&match?<>{m.text.slice(0,start)}<mark className="rounded bg-mark px-0.5 text-ink">{m.text.slice(start,start+match.length)}</mark>{m.text.slice(start+match.length)}</>:m.text}</blockquote><div className="flex flex-wrap gap-2"><Tone value={m.sentiment} confidence={m.confidence}/><span className={tag}>{m.topic}</span>{m.tags.map(t=><span key={t} className={`${tag} bg-fog`}>{t}</span>)}</div><h3 className="mt-6 font-semibold">Keyakinan Model</h3><div className="mt-3 space-y-3">{sentiments.map((s,i)=>{const n=m.sentiment===s?m.confidence:(1-m.confidence)/2;return <div key={s}><p className="mb-1 flex justify-between text-sm"><span>{s}</span><span className="font-mono">{fmt(n*100,1)}%</span></p><div className="h-2 rounded-full bg-line"><span className="block h-full rounded-full" style={{width:`${n*100}%`,background:colors[i]}}/></div></div>})}</div><button className={`${pill} mt-6`} disabled={feedback.includes(m.id)} onClick={()=>{setFeedback(v=>[...v,m.id]);notify('Masukan label dicatat untuk sesi ini')}}>{feedback.includes(m.id)?'Masukan tercatat':'Tandai salah label'}</button></>})()}
      {detail.kind==='post'&&(()=>{const p=detail.item;return <><h2 className="mt-4 text-3xl leading-tight tracking-tight">{p.title}</h2><p className="mt-2 text-sm text-mute">{p.platform} · {dateLabel(p.publishedAt,true)} · {p.region}</p><div className="my-5 overflow-hidden rounded-xl"><Thumbnail kind={p.thumbnail}/></div><div className="grid grid-cols-2 gap-3">{[['Likes',fmt(p.likes)],['Komentar',fmt(p.comments)],['Tayangan',fmt(p.views)],['Engagement',`${fmt(p.engagementRate,2)}%`]].map(([k,v])=><div className="rounded-xl border border-line p-3" key={k}><span className="text-sm text-mute">{k}</span><p className="font-mono text-xl">{v}</p></div>)}</div><h3 className="mt-5 mb-2 font-medium">Respons positif · {fmt(p.positiveRatio*100)}%</h3><Stack values={[p.positiveRatio,1-p.positiveRatio]}/><h3 className="mt-5 font-medium">Komentar terkait · sampel</h3>{rows.some(r=>r.topic===p.topic)?rows.filter(r=>r.topic===p.topic).sort((a,b)=>b.likes-a.likes).slice(0,3).map(r=><p key={r.id} className="mt-2 border-t border-line pt-2 text-sm">{r.text}</p>):<p className="mt-2 text-sm text-mute">Belum ada komentar terkait dalam cakupan ini.</p>}</>})()}
      {detail.kind==='article'&&(()=>{const a=detail.item;return <><h2 className="mt-4 text-3xl leading-tight tracking-tight">{a.headline}</h2><p className="mt-2 text-sm text-mute">{a.outlet} · {dateLabel(a.date,true)} · {a.region}</p><div className="my-5 flex flex-wrap gap-2"><Tone value={a.sentiment}/><span className={tag}>{a.topic}</span></div><p className="mb-5 text-[15px] leading-relaxed text-mute">Judul ini adalah contoh kliping untuk prototipe. Tautan membuka situs media, bukan artikel demo.</p><a href={a.url} target="_blank" rel="noreferrer" className={black}>Buka situs sumber<Icon name="upRight" size={17}/></a></>})()}
    </Dialog>}
    </div>
  </>
}
