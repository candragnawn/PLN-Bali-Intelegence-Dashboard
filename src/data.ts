export const topics = ['Pelayanan & PLN Mobile', 'Program TJSL', 'SPKLU & EV Bali', 'Gangguan Listrik', 'Tarif & Promo'] as const
export const sentiments = ['Positif', 'Netral', 'Negatif'] as const
export const colors = ['var(--pos)', 'var(--neu)', 'var(--neg)']
export const regions = ['Denpasar', 'Badung', 'Gianyar', 'Buleleng', 'Tabanan']
export const outlets = ['Bali Post', 'NusaBali', 'Radar Bali', 'Tribun Bali', 'Antara Bali'] as const
export const platforms = ['Instagram', 'TikTok', 'YouTube', 'News'] as const
export const categories = ['TJSL / CSR', 'Edukasi Layanan', 'Info Pemeliharaan', 'Promo & EV'] as const
export type Topic = typeof topics[number]
export type Sentiment = typeof sentiments[number]
export type Platform = typeof platforms[number]
export type Mention = { id:string; platform:Platform; source:string; author:string; text:string; createdAt:string; region:string; topic:Topic; sentiment:Sentiment; confidence:number; likes:number; tags:string[]; issue?:string; age:number }
export type Post = { id:string; category:typeof categories[number]; title:string; platform:Exclude<Platform,'News'>; publishedAt:string; likes:number; comments:number; shares:number; views:number; engagementRate:number; positiveRatio:number; thumbnail:string; region:string; age:number; block:number; topic:Topic }
export type Article = { id:string; outlet:typeof outlets[number]; headline:string; date:string; topic:Topic; sentiment:Sentiment; url:string; region:string; age:number }
export type CrisisIssue = { id:string; title:string; region:string; topic:Topic; severity:'Tinggi'|'Sedang'|'Rendah'; status:'Baru'|'Dipantau'|'Ditangani'; suggestedAction:string }
export type PipelineRun = { stage:'Bronze'|'Silver'|'Gold'; docs:number; status:'Berhasil'|'Gagal'; lastRun:string; durationSec:number }

export const clock = new Date()
const calendar = new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Makassar', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(clock)
const part = (type:string) => calendar.find(x=>x.type===type)?.value
const midnight = Date.parse(`${part('year')}-${part('month')}-${part('day')}T00:00:00+08:00`)
export const at = (age:number, hour=8) => new Date(midnight - age*86400000 + hour*3600000).toISOString()
export const dateLabel = (date:string, year=false) => new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',...(year?{year:'numeric'}:{}),timeZone:'Asia/Makassar'}).format(new Date(date))
export const fmt = (n:number, digits=0) => n.toLocaleString('id-ID',{minimumFractionDigits:digits,maximumFractionDigits:digits})
export const mean = (items:number[]) => items.length ? items.reduce((a,b)=>a+b,0)/items.length : 0
export const period = (days:number) => `${dateLabel(at(days-1))} – ${dateLabel(at(0),true)}`
export const relative = (age:number) => age===0 ? 'Hari ini' : age===1 ? 'Kemarin' : `${age} hari lalu`
let seed = 73
const rnd = () => ((seed = (Math.imul(1664525, seed)+1013904223)>>>0)/4294967296)
const pick = <T,>(a:readonly T[]) => a[Math.floor(rnd()*a.length)]
export const keywordList = ['#PLNBali','Pemadaman Canggu','SPKLU','PLN Mobile','TJSL UMKM','Listrik Hijau','Token Listrik','Gangguan Ubud','Tarif','Lampu Jalan']
const texts = [
  [['Pengaduan lewat PLN Mobile cepat ditindaklanjuti, terima kasih tim Bali.','Petugas datang pagi ini dan meteran sudah normal kembali.'],['Cara top up token lewat PLN Mobile gimana ya?','Kalau ganti nama pelanggan bisa lewat aplikasi nggak, min?'],['Aplikasi PLN Mobile masih gagal waktu saya mau beli token.','Laporan lampu jalan belum ditanggapi, mohon dicek.']],
  [['Program binaan tenun di Gianyar keren, semoga UMKM makin maju.','Senang lihat warga ikut penanaman mangrove di Benoa.'],['Info pendaftaran pelatihan UMKM ini di mana ya?','Program binaan ini rencananya sampai bulan apa?'],['Mohon jadwal pelatihan UMKM diumumkan lebih awal.']],
  [['Alhamdulillah SPKLU di Ngurah Rai sekarang gampang dipakai, charging cepat banget 👍','SPKLU Ngurah Rai membantu banget buat perjalanan ke Bali selatan.'],['SPKLU di bandara buka 24 jam atau ada jam operasional?'],['Kemarin antre cukup lama di SPKLU, semoga unitnya ditambah.']],
  [['Terima kasih listrik sudah kembali sebelum jam yang diumumkan.'],['Ada jadwal pemeliharaan jaringan di Badung akhir pekan ini?','Mohon info area yang terdampak pemeliharaan besok.'],['Udah 3 jam mati lampu di Canggu, mohon info estimasi nyalanya min','Pemeliharaan di Badung mendadak sekali, usaha jadi terganggu.','Gangguan Ubud malam ini berulang lagi, mohon ditangani.']],
  [['Promo tambah daya lumayan membantu usaha kecil kami.'],['Tagihan bulan ini kok naik ya, ada promo diskon tambah daya?','Tarif listrik untuk pelanggan usaha kecil bisa dilihat di mana?'],['Biaya tambah daya masih terasa berat untuk usaha saya.']],
]
export const issues:CrisisIssue[] = [
  {id:'canggu',title:'Pemadaman listrik berulang di Canggu',region:'Badung',topic:topics[3],severity:'Tinggi',status:'Baru',suggestedAction:'Terbitkan estimasi pemulihan yang terverifikasi dan perbarui informasi secara berkala di Instagram dan PLN Mobile.'},
  {id:'badung',title:'Keluhan jadwal pemeliharaan Badung',region:'Badung',topic:topics[3],severity:'Sedang',status:'Dipantau',suggestedAction:'Bagikan jadwal dan peta area terdampak lebih awal. Siapkan jawaban singkat untuk sektor usaha dan pariwisata.'},
  {id:'ubud',title:'Gangguan jaringan di sekitar Ubud',region:'Gianyar',topic:topics[3],severity:'Rendah',status:'Ditangani',suggestedAction:'Konfirmasi pemulihan jaringan dan pantau respons warga setelah pembaruan informasi.'},
]
const makeMentions = (offset:number, target:number) => {
  const result:Mention[]=[]
  for(let age=offset;age<offset+90;age++){
    const weekday=new Date(at(age,12)).getUTCDay()
    const baseline=(age-offset<30?4:2)+(weekday===0||weekday===6?0:1)+Math.floor(rnd()*3)
    const spike=age===5?11:age===15?9:age===23?13:0
    const n=Math.round(baseline*target/400)+spike
    for(let i=0;i<n;i++){
      const event=i<spike ? (age===5?'canggu':age===15?'badung':'spklu') : age<12&&i===n-1&&age%4===0?'ubud':undefined
      const roll=rnd()
      const topic=event==='spklu'?topics[2]:event?topics[3]:topics[roll<.34?0:roll<.58?1:roll<.77?2:roll<.92?3:4]
      const t=topics.indexOf(topic)
      const r=rnd()
      const s=event==='spklu'?0:event?2:r<(t===3?.20:.66)?0:r<(t===3?.52:.91)?1:2
      const platform=pick(['Instagram','Instagram','Instagram','TikTok','YouTube','News'] as const)
      const tags=[['PLN Mobile','Token Listrik','Lampu Jalan'],['TJSL UMKM','Listrik Hijau'],['SPKLU','Listrik Hijau'],event==='canggu'?['Pemadaman Canggu']:event==='ubud'?['Gangguan Ubud']:[],['Tarif']][t]
      let text=pick(texts[t][s])
      if(event==='canggu')text=texts[3][2][0]
      if(event==='badung')text=texts[3][2][1]
      if(event==='ubud')text=texts[3][2][2]
      result.push({id:`m-${age}-${i}`,age,platform,source:platform==='News'?pick(outlets):platform,author:pick(['@w***a_dewi','@g***e_bali','@p***u_id','@k***k_27','@a***g.bali','@m***e_91','@d***i_putra','@r***a_18']),text,createdAt:at(age,age===0?6:7+Math.floor(rnd()*15)),region:event==='canggu'||event==='badung'||event==='spklu'?'Badung':event==='ubud'?'Gianyar':pick(regions),topic,sentiment:sentiments[s],confidence:.78+rnd()*.21,likes:Math.round(rnd()**2*140),tags:rnd()<.55?[...tags,'#PLNBali']:tags,issue:event})
    }
  }
  return result
}
export const mentions=makeMentions(0,400)
const postTitles=['Pemberdayaan UMKM Tenun Binaan PLN Peduli Gianyar','Aksi Penanaman Mangrove & Energi Bersih Benoa','Dukungan SPKLU untuk Pariwisata Hijau Ubud','Tutorial beli token melalui PLN Mobile','Jadwal perawatan jaringan Bali','Promo tambah daya untuk rumah tangga','Listrik hijau untuk desa berdaya','Panduan menggunakan SPKLU Bali','Pelatihan pemasaran digital UMKM binaan']
const makePosts=(offset:number)=>Array.from({length:40},(_,i):Post=>{
  const j=i<3?0:i%4, age=offset+(i<3?2+i*3:Math.floor((i-2)*89/38)), category=categories[j]
  const block=i<3?4:Math.floor(rnd()*6)
  const isPeak=i<3||block===4
  const platform=i<3?'Instagram':pick(['Instagram','TikTok','YouTube'] as const)
  const views=Math.round(2600+rnd()*18500)
  const rate=(j===0?4.2:2.35)+rnd()*(j===0?2.7:1.6)+(isPeak?(j===0?3.1:1.8):0)
  const interactions=Math.round(views*rate/100), comments=Math.round(interactions*(.08+rnd()*.12)), shares=Math.round(interactions*.13)
  return {id:`p-${offset}-${i}`,age,block,category,title:i<3?postTitles[i]:j===0?postTitles[6+(i%3===0?2:0)]:postTitles[2+j],platform,publishedAt:at(age,[7,9,12,15,18,21][block]),likes:interactions-comments-shares,comments,shares,views,engagementRate:interactions/views*100,positiveRatio:j===0?.7+rnd()*.26:.47+rnd()*.38,thumbnail:`${i%3}`,region:i<3?['Gianyar','Badung','Gianyar'][i]:pick(regions),topic:i===2?topics[2]:[topics[1],topics[0],topics[3],topics[4]][j]}
})
export const posts=makePosts(0)
export const archive={mentions:makeMentions(90,370),posts:makePosts(90)}
const domains=['balipost.com','nusabali.com','radarbali.jawapos.com','bali.tribunnews.com','bali.antaranews.com']
const headlines=['PLN UID Bali Resmikan SPKLU Baru di Bandara Ngurah Rai','Warga Canggu Keluhkan Pemadaman Listrik Berulang','PLN Peduli Salurkan Bantuan Alat Tenun untuk UMKM Gianyar','Pemeliharaan Jaringan Listrik di Badung Dijadwalkan Akhir Pekan','PLN Bali Perluas Sosialisasi Layanan PLN Mobile','Pelanggan Bali Manfaatkan Promo Tambah Daya','Komunitas Bali Dukung Inisiatif Energi Bersih PLN','PLN Imbau Warga Laporkan Gangguan melalui Aplikasi']
export const articles=Array.from({length:80},(_,i):Article=>{
  const k=i%headlines.length, o=i<5?i:Math.floor(rnd()*5), age=i<4?[23,5,2,15][i]:Math.floor((i-3)*89/77)
  return {id:`a-${i}`,outlet:outlets[o],headline:headlines[k],date:at(age),age,topic:[topics[2],topics[3],topics[1],topics[3],topics[0],topics[4],topics[1],topics[0]][k],sentiment:sentiments[[0,2,0,1,0,1,0,1][k]],url:`https://${domains[o]}/`,region:k<4?[regions[1],regions[1],regions[2],regions[1]][k]:pick(regions)}
})
export const distribution = (rows:{sentiment:Sentiment}[]) => sentiments.map(s=>rows.filter(r=>r.sentiment===s).length)
export const index = (rows:Mention[]) => rows.length ? (distribution(rows)[0]+.5*distribution(rows)[1])/rows.length*100 : 0
export const daily = (days:number, rows:Mention[]) => {
  const step=1
  return Array.from({length:Math.ceil(days/step)},(_,i)=>{
    const age=days-1-i*step
    const list=rows.filter(x=>x.age<=age&&x.age>age-step)
    return {age,label:dateLabel(at(age)),values:distribution(list),issue:list.some(x=>x.issue==='canggu')?'Pemadaman Canggu':list.some(x=>x.issue==='spklu')?'Peluncuran SPKLU Ngurah Rai':list.some(x=>x.issue==='badung')?'Pemeliharaan Badung':undefined}
  })
}
