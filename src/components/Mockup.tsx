import type { projects } from '../content'

export type MockupId = (typeof projects)[number]['id']

// Gambar konsep yang dibuat dengan HTML, supaya tajam di semua layar.
function Screen({ id }: { id: MockupId }) {
  if (id === 'kopi')
    return (
      <div className="flex h-full flex-col justify-between bg-[#2b1a12] p-3 text-[#f6e7d3]">
        <span className="text-xs">Kopi Pagi</span>
        <p className="font-display text-xl font-bold leading-none sm:text-3xl">Seduh pagi, antar ke mejamu.</p>
        <div className="grid grid-cols-3 gap-2 text-[11px] text-[#2b1a12]">
          {['Tubruk 12k', 'Susu 18k', 'Aren 20k'].map((item) => (
            <span key={item} className="rounded-md bg-[#f6e7d3] px-2 py-3">
              {item}
            </span>
          ))}
        </div>
        <span className="self-start rounded-full bg-[#ff8a3d] px-4 py-1.5 text-xs font-semibold text-[#2b1a12]">
          Pesan
        </span>
      </div>
    )
  if (id === 'klinik')
    return (
      <div className="flex h-full flex-col gap-3 bg-white p-5 text-[#0c2a4d]">
        <span className="text-xs">Klinik Senyum</span>
        <p className="font-display text-2xl font-bold leading-tight">Jadwal dokter hari ini</p>
        {['drg. A · 09.00', 'drg. B · 13.00', 'drg. C · 17.00'].map((row) => (
          <div key={row} className="flex items-center justify-between rounded-lg bg-[#e3f0ff] px-3 py-2 text-xs">
            <span>{row}</span>
            <span className="rounded-full bg-[#1565d8] px-3 py-1 text-white">Daftar</span>
          </div>
        ))}
      </div>
    )
  return (
    <div className="grid h-full grid-cols-[3fr_2fr] bg-[#161616] text-white">
      <div className="grid grid-cols-2 content-start gap-2 p-4 text-xs">
        {['Nasi goreng', 'Es teh', 'Mie ayam', 'Kerupuk', 'Sate', 'Kopi'].map((item) => (
          <span key={item} className="rounded-md bg-[#2a2a2a] px-2 py-4">
            {item}
          </span>
        ))}
      </div>
      <div className="flex flex-col justify-between bg-[#d4f25a] p-4 text-xs text-[#10231c]">
        <span>2x Nasi goreng</span>
        <p className="font-display text-2xl font-bold">Rp36.000</p>
        <span className="rounded-md bg-[#10231c] py-2 text-center font-semibold text-white">Bayar</span>
      </div>
    </div>
  )
}

export function Mockup({ id }: { id: MockupId }) {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-xl bg-ink p-1.5 shadow-[0_24px_48px_-24px_rgba(16,35,28,0.5)]">
      <div className="flex gap-1.5 px-2 py-1.5">
        <span className="size-2 rounded-full bg-white/30" />
        <span className="size-2 rounded-full bg-white/30" />
        <span className="size-2 rounded-full bg-white/30" />
      </div>
      <div className="aspect-[4/3] overflow-hidden rounded-lg">
        <Screen id={id} />
      </div>
    </div>
  )
}
