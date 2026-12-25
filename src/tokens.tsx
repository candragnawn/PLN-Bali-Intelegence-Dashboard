import { useEffect, useState } from 'react'
import { Card, CardTitle, pill, Segment } from './views'
import { Icon } from './visuals'

type Swatch = { token: string; label: string; role: string }
type ContrastPair = { label: string; fg: string; bg: string; large?: boolean }

const brandSwatches: Swatch[] = [
  { token: '--pln-blue', label: 'PLN Blue · Pantone 2995 C', role: 'Aksen utama, seri TJSL, tautan & fokus' },
  { token: '--pln-yellow', label: 'PLN Yellow · Pantone 803 C', role: 'Garis tab aktif hero, titik LIVE, aksen gelap' },
  { token: '--pln-red', label: 'PLN Red · Pantone Red 032 C', role: 'Hanya petir pada logo mark (bukan UI)' },
  { token: '--pln-teal', label: 'PLN Teal · Pantone 3135 C', role: 'Garis atas KPI TJSL, seri kategori ke-2' },
  { token: '--pln-deep', label: 'PLN Deep · Pantone 7477 C', role: 'Pill aktif, tombol primer, puncak heatmap' },
]

const blueScale: Swatch[] = [
  { token: '--pln-blue-50', label: 'Blue 50', role: 'Hover baris tabel (60%)' },
  { token: '--pln-blue-100', label: 'Blue 100', role: 'Hover tombol hero, heatmap level 1' },
  { token: '--pln-blue-200', label: 'Blue 200', role: 'Border chip TJSL, aksen peta' },
  { token: '--pln-blue-300', label: 'Blue 300', role: 'Panah alur pipeline, heatmap level 2' },
  { token: '--pln-blue-400', label: 'Blue 400', role: 'Sparkline Public Sentiment Index' },
  { token: '--pln-blue-500', label: 'Blue 500 (Brand)', role: 'Ring fokus, titik badge, seri TJSL' },
  { token: '--pln-blue-600', label: 'Blue 600', role: 'Skala menengah UI' },
  { token: '--pln-blue-700', label: 'Blue 700', role: 'Teks tautan, kata miring H2, hover kartu' },
  { token: '--pln-blue-800', label: 'Blue 800 (Deep)', role: 'Tombol CTA primer, pill aktif' },
  { token: '--pln-blue-900', label: 'Blue 900', role: 'Kontras gelap tinggi' },
]

const semanticSwatches: Swatch[] = [
  { token: '--pos', label: 'Positif (Emerald)', role: 'Sentimen positif, status berhasil' },
  { token: '--neu', label: 'Netral (Gray)', role: 'Sentimen netral, stage Silver' },
  { token: '--neg', label: 'Negatif / Alert', role: 'Sentimen negatif, krisis, error pipeline' },
  { token: '--yellow-amber-fill', label: 'Amber Fill', role: 'Stage Gold, seri ke-4, chip terang' },
  { token: '--yellow-amber-text', label: 'Amber Text', role: 'Teks peringatan di atas kanvas putih' },
  { token: '--sev-mid-bg', label: 'Yellow Soft', role: 'Latar pill keparahan Sedang' },
  { token: '--sev-high-bg', label: 'Red Soft', role: 'Latar pill keparahan Tinggi' },
  { token: '--medal-bronze', label: 'Bronze Tint', role: 'Stage Bronze medallion' },
]

const chartPalette: Swatch[] = [
  { token: '--series-1', label: 'Seri 1 · TJSL', role: 'PLN Blue 500 (selalu menonjol)' },
  { token: '--series-2', label: 'Seri 2', role: 'PLN Teal' },
  { token: '--series-3', label: 'Seri 3', role: 'PLN Deep' },
  { token: '--series-4', label: 'Seri 4', role: 'Amber Fill' },
  { token: '--series-5', label: 'Seri 5 / Lainnya', role: 'Neutral Gray' },
]

const contrastPairs: ContrastPair[] = [
  { label: 'Teks utama di kanvas putih', fg: '--ink', bg: '--surface' },
  { label: 'Teks sekunder (mute) di putih', fg: '--mute', bg: '--surface' },
  { label: 'Teks tautan (--link) di putih', fg: '--link', bg: '--surface' },
  { label: 'Teks H2 miring (--accent) di putih', fg: '--accent', bg: '--surface' },
  { label: 'Teks putih di Pill Aktif / CTA (--selected)', fg: '--neutral-0', bg: '--selected' },
  { label: 'Teks putih di Hover CTA (--selected-hover)', fg: '--neutral-0', bg: '--selected-hover' },
  { label: 'Teks hitam di Amber Fill', fg: '--ink', bg: '--yellow-amber-fill' },
  { label: 'Teks Sedang di Yellow Soft', fg: '--sev-mid-fg', bg: '--sev-mid-bg' },
  { label: 'Teks Tinggi di Red Soft', fg: '--sev-high-fg', bg: '--sev-high-bg' },
  { label: 'Teks Positif di Emerald Soft', fg: '--tone-pos-fg', bg: '--tone-pos-bg' },
  { label: 'Teks hero sekunder di Hero Dark', fg: '--hero-fg-3', bg: '--hero' },
  { label: 'PLN Yellow di Hero Dark (ikon/garis)', fg: '--pln-yellow', bg: '--hero', large: true },
]

function parseCssColor(value: string): [number, number, number] | null {
  const el = document.createElement('span')
  el.style.color = value
  el.style.display = 'none'
  document.body.appendChild(el)
  const rgb = getComputedStyle(el).color
  el.remove()
  const m = rgb.match(/\d+/g)
  return m && m.length >= 3 ? [+m[0], +m[1], +m[2]] : null
}

function toHex(rgb: [number, number, number]) {
  return `#${rgb.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`
}

function luminance([r, g, b]: [number, number, number]) {
  const [rs, gs, bs] = [r, g, b].map(c => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

function contrastRatio(a: [number, number, number], b: [number, number, number]) {
  const l1 = luminance(a), l2 = luminance(b)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

export function TokensPage({ theme, setTheme, onBack }: { theme: 'pln' | 'mono'; setTheme: (label: string) => void; onBack: () => void }) {
  const [resolved, setResolved] = useState<Record<string, { hex: string; rgb: [number, number, number] }>>({})

  useEffect(() => {
    const root = document.documentElement
    const styles = getComputedStyle(root)
    const allTokens = new Set([
      ...brandSwatches.map(s => s.token),
      ...blueScale.map(s => s.token),
      ...semanticSwatches.map(s => s.token),
      ...chartPalette.map(s => s.token),
      ...contrastPairs.flatMap(p => [p.fg, p.bg]),
    ])
    const next: Record<string, { hex: string; rgb: [number, number, number] }> = {}
    allTokens.forEach(token => {
      const raw = styles.getPropertyValue(token).trim()
      const rgb = raw ? parseCssColor(raw) : null
      if (rgb) next[token] = { hex: toHex(rgb), rgb }
    })
    setResolved(next)
  }, [theme])

  const renderGrid = (items: Swatch[]) => (
    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {items.map(item => (
        <div key={item.token} className="overflow-hidden rounded-xl border border-line bg-white">
          <div className="h-14 border-b border-line" style={{ backgroundColor: `var(${item.token})` }} />
          <div className="p-3">
            <p className="text-[13px] font-medium text-ink">{item.label}</p>
            <p className="mt-0.5 font-mono text-[11px] text-accent">{resolved[item.token]?.hex ?? '—'}</p>
            <p className="mt-1 font-mono text-[11px] text-mute">{item.token}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-mute">{item.role}</p>
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-white text-ink">
      <div className="mx-auto max-w-[1432px] px-5 py-10 sm:px-8 xl:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[11px] tracking-[.075em] text-ink shadow-[0_4px_10px_rgba(0,0,0,.05)]">
              <span className="size-1.5 rounded-full bg-brand" />DESIGN SYSTEM
            </span>
            <h1 className="mt-3 text-[clamp(22px,2.4vw,30px)] leading-[1.15] font-normal tracking-[-.03em]">
              PLN Brand <em className="font-extralight text-accent">Design Tokens</em>
            </h1>
            <p className="mt-2 text-[13px] text-mute">
              Sistem token terpusat untuk PLN UID Bali Humas Intelligence. Ubah tema untuk membandingkan palet PLN dengan monokrom awal.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Segment label="Tema warna" items={['PLN', 'Monokrom']} value={theme === 'mono' ? 'Monokrom' : 'PLN'} onChange={setTheme} />
            <button onClick={onBack} className={pill}>
              <Icon name="left" size={16} />Kembali ke Dashboard
            </button>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <Card>
            <CardTitle title="1. Brand Swatches (PLN Corporate Identity)" sub="Proporsi 60-30-10: ~90% netral, ~8% keluarga PLN Blue, ~2% aksen Yellow & Red." />
            {renderGrid(brandSwatches)}
          </Card>

          <Card>
            <CardTitle title="2. UI-Safe Blue Scale" sub="Warna merek murni tidak dipakai di permukaan luas; teks kecil di putih menggunakan Blue 700 ke atas." />
            {renderGrid(blueScale)}
          </Card>

          <Card>
            <CardTitle title="3. Semantic & Status Colors" sub="Sentimen tetap hijau/abu/merah yang tegas agar tidak ambigu." />
            {renderGrid(semanticSwatches)}
          </Card>

          <Card>
            <CardTitle title="4. Data Visualization Palette" sub="Urutan kategori non-sentimen: TJSL selalu Blue 500 agar menonjol dibanding kategori reguler." />
            {renderGrid(chartPalette)}
          </Card>

          <Card>
            <CardTitle title="5. WCAG AA Contrast Checker" sub="Verifikasi rasio kontras minimum 4,5:1 untuk teks normal dan 3,0:1 untuk teks besar / elemen grafis." />
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead className="border-b border-line text-xs text-mute">
                  <tr>
                    <th className="py-2.5 pr-4 font-normal">Pasangan Warna</th>
                    <th className="py-2.5 pr-4 font-normal">Contoh</th>
                    <th className="py-2.5 pr-4 font-normal">Foreground / Background</th>
                    <th className="py-2.5 pr-4 font-normal">Rasio</th>
                    <th className="py-2.5 font-normal">WCAG AA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {contrastPairs.map(pair => {
                    const fg = resolved[pair.fg], bg = resolved[pair.bg]
                    const ratio = fg && bg ? contrastRatio(fg.rgb, bg.rgb) : 0
                    const threshold = pair.large ? 3.0 : 4.5
                    const pass = ratio >= threshold
                    return (
                      <tr key={pair.label} className="hover:bg-row-hover">
                        <td className="py-2.5 pr-4 font-normal">{pair.label}</td>
                        <td className="py-2.5 pr-4">
                          <span
                            className="inline-flex items-center rounded-md border border-line px-2 py-0.5 text-xs font-normal"
                            style={{ color: `var(${pair.fg})`, backgroundColor: `var(${pair.bg})` }}
                          >
                            Aa Bb 123
                          </span>
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-xs text-mute">
                          {fg?.hex ?? '—'} / {bg?.hex ?? '—'}
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-xs">{ratio ? `${ratio.toFixed(2)}:1` : '—'}</td>
                        <td className="py-2.5">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-normal ${pass ? 'bg-tone-pos-bg text-tone-pos-fg' : 'bg-tone-neg-bg text-tone-neg-fg'}`}>
                            <span className="size-1.5 rounded-full bg-current" />
                            {pass ? `PASS (≥${threshold}:1)` : `FAIL (<${threshold}:1)`}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
