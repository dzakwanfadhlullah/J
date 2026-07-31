import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  Clock3,
  Code2,
  Image as ImageIcon,
  Menu,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react'

const sharingDurations = [
  ['1 hari', 'Rp 8.000'],
  ['3 hari', 'Rp 16.000'],
  ['7 hari', 'Rp 20.000'],
  ['2 minggu', 'Rp 25.000'],
  ['1 bulan', 'Rp 30.000'],
]

const SHOPEE_CHECKOUT_URL = import.meta.env.VITE_SHOPEE_URL || 'https://t.co/shjGKrKXm0'
const X_PROFILE_URL = import.meta.env.VITE_X_URL || 'https://x.com/skrrtpapa'
const WHATSAPP_NUMBER = '6285947527937'

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

const whatsappMessages = {
  contact: 'Halo kak, saya baru lihat website JStar dan ingin konsultasi dulu soal paket ChatGPT Plus yang paling cocok untuk kebutuhan saya.',
  menu: 'Halo kak, saya baru buka website JStar dan ingin tanya langsung soal paket ChatGPT Plus yang paling cocok untuk kebutuhan saya.',
  sharing: 'Halo kak, saya tertarik dengan paket Plus Sharing. Bisa bantu jelaskan pilihan durasi dan proses aktivasinya?',
  private: 'Halo kak, saya ingin pesan paket Plus Private untuk 1 bulan. Apakah saat ini masih tersedia dan bagaimana proses aktivasinya?',
}

const privateFeatures = [
  { label: 'Model AI tingkat lanjut', icon: Sparkles },
  { label: 'Pembuatan gambar dengan mode Thinking', icon: ImageIcon },
  { label: 'Memori lebih luas antarpercakapan', icon: BrainCircuit },
  { label: 'Kuota Riset Mendalam lebih besar', icon: Search },
  { label: 'Akses agen coding Codex', icon: Code2 },
]

const sharingFeatures = [
  { label: 'Model AI tingkat lanjut', icon: Sparkles },
  { label: 'Pembuatan gambar dengan mode Thinking', icon: ImageIcon },
  { label: 'Memori lebih luas antarpercakapan', icon: BrainCircuit },
  { label: 'Kuota Riset Mendalam lebih besar', icon: Search },
]

function BrandMark({ compact = false }) {
  return (
    <span className="inline-flex items-center" aria-label="JStar terverifikasi">
      <span className={`${compact ? 'text-[16px]' : 'text-[22px]'} font-semibold leading-none tracking-[-0.04em] text-[#101010]`}>J</span>
      <Star className={`${compact ? 'h-5 w-5' : 'h-7 w-7'} -ml-[1px] fill-[#ffb13b] text-[#ffb13b]`} strokeWidth={1.4} aria-hidden="true" />
      <BadgeCheck className={`${compact ? 'h-[14px] w-[14px]' : 'h-[17px] w-[17px]'} ml-1 fill-[#2f80ed] text-white`} strokeWidth={2.6} aria-hidden="true" />
    </span>
  )
}

function Logo() {
  return (
    <a href="#top" className="inline-flex h-8 items-center" aria-label="JStar beranda">
      <BrandMark />
    </a>
  )
}

function WorkspaceBadge() {
  return (
    <div
      className="inline-flex items-center gap-[3px] rounded-full border border-white/50 bg-[linear-gradient(180deg,rgba(255,255,255,.72)_0%,rgba(255,255,255,.34)_100%)] px-2 py-[4px] shadow-[0_1px_2px_rgba(0,0,0,.04),inset_0_1px_0_rgba(255,255,255,.92)] backdrop-blur-md"
      data-node-id="112:7950"
    >
      <BrandMark compact />
      <span className="text-[11px] font-medium leading-none tracking-[-0.01em] text-[#101010]">Workspace</span>
    </div>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const updateScroll = () => {
      setScrollY(window.scrollY || 0)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)

    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  const progress = Math.min(scrollY / 88, 1)
  const eased = progress * progress * (3 - 2 * progress)
  const width = `min(calc(100vw - ${24 * eased}px), ${1120 - 200 * eased}px)`
  const radius = `${26 * eased}px`
  const top = `${12 * eased}px`
  const translateY = `${4 * (1 - eased)}px`
  const scale = 1 - 0.012 * eased
  const shadow = eased
    ? `0 12px 12px rgba(0, 0, 0, ${0.1 * eased}), 0 2px 4px rgba(0, 0, 0, ${0.06 * eased})`
    : 'none'
  const borderColor = `rgba(255, 255, 255, ${0.68 * eased})`
  const background = `linear-gradient(180deg, rgba(255, 255, 255, ${0.06 + 0.34 * eased}) 0%, rgba(255, 255, 255, ${0.24 + 0.52 * eased}) 100%)`
  const backdropFilter = `blur(${20 * eased}px)`
  const menuOffset = `${57 + 6 * eased}px`

  return (
    <header className="fixed inset-x-0 z-30 px-3 transition-[top] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ top }} data-node-id="103:2779">
      <div
        className="relative mx-auto h-[52px] w-full overflow-hidden backdrop-blur-xl transition-[width,transform,border-radius,box-shadow,background,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
        style={{
          width,
          borderRadius: radius,
          transform: `translate3d(0, ${translateY}, 0) scale(${scale})`,
          boxShadow: shadow,
          border: `1px solid ${borderColor}`,
          background,
          WebkitBackdropFilter: backdropFilter,
          backdropFilter,
        }}
      >
        <div className="relative z-10 flex h-full items-center justify-between gap-3 py-2 pl-3 pr-2 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-2 md:pl-4" data-node-id="103:2781">
          <div className="justify-self-start" data-node-id="103:2784"><Logo /></div>
          <nav className="hidden items-center gap-4 md:flex" aria-label="Navigasi utama" data-node-id="103:2792">
            <a href="#top" className="text-[16px] leading-[22.4px] tracking-[-0.32px] text-[#030302] transition-opacity hover:opacity-55">Tentang</a>
            <a href="#paket" className="text-[16px] leading-[22.4px] tracking-[-0.32px] text-[#030302] transition-opacity hover:opacity-55">Paket</a>
            <a href={SHOPEE_CHECKOUT_URL} target="_blank" rel="noreferrer" className="text-[16px] leading-[22.4px] tracking-[-0.32px] text-[#030302] transition-opacity hover:opacity-55">Shopee</a>
            <a href="#footer" className="text-[16px] leading-[22.4px] tracking-[-0.32px] text-[#030302] transition-opacity hover:opacity-55">Bantuan</a>
          </nav>
          <div className="hidden items-center justify-self-end gap-3 md:flex" data-node-id="103:2813">
            <a href={whatsappLink(whatsappMessages.contact)} target="_blank" rel="noreferrer" className="text-[16px] leading-[22.4px] tracking-[-0.32px] text-[#030302] transition-opacity hover:opacity-55">Hubungi</a>
            <a href="#paket" className="inline-flex h-9 items-center justify-center rounded-full bg-[#030302] px-[14px] text-[16px] font-medium leading-6 text-white shadow-[0_1px_1.5px_rgba(0,0,0,.10),0_1px_1px_rgba(0,0,0,.10)] transition-colors hover:bg-[#242424]">Pilih paket</a>
          </div>
          <button onClick={() => setMenuOpen((value) => !value)} className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#030302] text-white md:hidden" aria-label="Buka menu">
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.7)_40%,rgba(255,255,255,0)_75%,rgba(255,255,255,0)_95%,rgba(255,255,255,.7)_100%)] transition-opacity duration-500"
          style={{ opacity: eased }}
          data-node-id="103:2780"
        />
      </div>
      {menuOpen && (
          <nav className="absolute left-3 right-3 overflow-hidden rounded-[22px] border border-white/70 bg-white/90 p-2 shadow-[0_12px_30px_rgba(0,0,0,.12)] backdrop-blur-xl md:hidden" style={{ top: menuOffset }}>
            <a onClick={() => setMenuOpen(false)} href="#top" className="block rounded-xl px-4 py-3 text-[16px] tracking-[-0.32px] hover:bg-black/[.04]">Tentang</a>
            <a onClick={() => setMenuOpen(false)} href="#paket" className="block rounded-xl px-4 py-3 text-[16px] tracking-[-0.32px] hover:bg-black/[.04]">Paket</a>
            <a onClick={() => setMenuOpen(false)} href={SHOPEE_CHECKOUT_URL} target="_blank" rel="noreferrer" className="block rounded-xl px-4 py-3 text-[16px] tracking-[-0.32px] hover:bg-black/[.04]">Shopee</a>
            <a onClick={() => setMenuOpen(false)} href={whatsappLink(whatsappMessages.menu)} target="_blank" rel="noreferrer" className="block rounded-xl px-4 py-3 text-[16px] tracking-[-0.32px] hover:bg-black/[.04]">WhatsApp</a>
          </nav>
        )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="flex flex-col items-center px-4 pb-20 pt-[84px] text-center" data-node-id="170:1743">
      <div className="flex items-center" data-node-id="170:1748"><WorkspaceBadge /></div>
      <h1 className="mt-3 text-[48px] font-medium leading-none tracking-[-1.92px] text-[#0d0d0d] sm:text-[64px]" data-node-id="170:1751">ChatGPT Plus</h1>
      <p className="mt-8 max-w-[560px] text-[17px] leading-7 tracking-[-0.17px] text-[#0d0d0d]" data-node-id="170:1754">Pilih akses fleksibel untuk kebutuhan pribadi maupun pekerjaan Anda.</p>
    </section>
  )
}

function FeatureRow({ children, trailing, icon: Icon }) {
  return (
    <li className="flex min-h-[23px] items-start gap-4 text-sm leading-[22.96px] tracking-[-0.14px] text-[#0d0d0d]">
      <span className="mt-[1px] grid h-5 w-5 shrink-0 place-items-center text-[#0d0d0d]">
        {Icon && <Icon size={18} strokeWidth={1.55} aria-hidden="true" />}
      </span>
      <span className="flex min-w-0 flex-1 items-start justify-between gap-4"><span>{children}</span>{trailing && <span className="shrink-0 font-medium">{trailing}</span>}</span>
    </li>
  )
}

function PricingCard({ title, description, price, suffix, button, children, note, whatsappMessage, featured = false, extraLabel, extraChildren }) {
  return (
    <article className={`flex min-h-[758px] w-full max-w-[334px] flex-col overflow-hidden border-[0.889px] ${featured ? 'rounded-[14px] border-[#b9dafe] bg-[linear-gradient(180deg,#e8f4ff_0%,#f2f8ff_38%,#ffffff_82%)] shadow-[0_14px_36px_rgba(47,128,237,.08)]' : 'rounded-[6px] border-black/[.07] bg-white'}`} data-node-id={featured ? '170:1939' : '170:1866'}>
      <div className={`flex min-h-[258px] flex-col gap-7 border-b-[0.889px] px-3 pb-5 pt-3 ${featured ? 'border-[#cce3fb]' : 'border-black/[.05]'}`} data-node-id={featured ? '170:1940' : '170:1867'}>
        <div>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[30px] font-medium leading-[39.6px] tracking-[-0.3px] text-[#0d0d0d]">{title}</h2>
            {featured && <span className="rounded-full bg-[#dcecff] px-2.5 py-1 text-[9px] font-semibold uppercase leading-4 tracking-[0.04em] text-[#306cc7]">Recommended</span>}
          </div>
          <p className="min-h-14 text-[17px] leading-7 tracking-[-0.17px] text-[#0d0d0d]">{description}</p>
        </div>
        <div className="mt-auto flex flex-col gap-4">
          <div className="flex min-h-[38px] items-end gap-[5px] px-1 py-1">
            <span className="text-[30px] font-medium leading-[30px] tracking-[-0.3px] text-[#0d0d0d]">{price}</span>
            <span className="pb-[1px] text-sm leading-[17.5px] tracking-[-0.14px] text-[#5d5d5d]">{suffix}</span>
          </div>
          <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noreferrer" className={`flex min-h-9 w-full items-center justify-center rounded-full px-5 text-sm font-medium leading-[22.96px] tracking-[-0.14px] text-white transition-colors ${featured ? 'bg-[#2f80ed] hover:bg-[#2473dc]' : 'bg-[#0d0d0d] hover:bg-[#252525]'}`}>
            {button}<ArrowUpRight className="ml-1" size={15} strokeWidth={1.8} />
          </a>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 px-4 pb-6">
        <div>
          <div className={`border-b-[0.889px] py-[18px] text-center text-sm font-semibold leading-[22.96px] tracking-[-0.14px] text-[#0d0d0d] ${featured ? 'border-[#cce3fb]' : 'border-black/[.05]'}`}>
            {title === 'Plus Sharing' ? 'Pilih durasi:' : 'Termasuk dalam paket:'}
          </div>
          <ul className="mt-5 flex flex-col gap-3">{children}</ul>
          {extraChildren && (
            <>
              <div className={`mt-6 border-b-[0.889px] py-[18px] text-center text-sm font-semibold leading-[22.96px] tracking-[-0.14px] text-[#0d0d0d] ${featured ? 'border-[#cce3fb]' : 'border-black/[.05]'}`}>
                {extraLabel || 'Termasuk dalam paket:'}
              </div>
              <ul className="mt-5 flex flex-col gap-3">{extraChildren}</ul>
            </>
          )}
        </div>
        {note && <p className="text-sm leading-[17.5px] tracking-[-0.14px] text-[#5d5d5d] underline underline-offset-2">{note}</p>}
      </div>
    </article>
  )
}

function Pricing() {
  return (
    <section id="paket" className="px-5 pb-28 pt-0 lg:px-8" data-node-id="170:1758">
      <div className="mx-auto max-w-[1408px]">
        <div className="mb-8 flex justify-center" data-node-id="170:1763">
          <div className="grid w-full max-w-[512px] grid-cols-2 rounded-[9px] bg-[#f2f2f2] p-[7px] text-sm">
            <span className="flex h-11 items-center justify-center rounded-[7px] bg-white font-medium text-[#0d0d0d] shadow-[0_1px_2px_rgba(0,0,0,.08)]">Individu</span>
            <span className="flex h-11 items-center justify-center text-[#5d5d5d]">Akses ChatGPT Plus</span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:items-stretch" data-node-id="170:1784">
          <PricingCard
            title="Plus Sharing"
            description="Akses Plus fleksibel untuk tugas dan proyek sehari-hari"
            price="Mulai Rp 8.000"
            suffix="/ hari"
            button="Pilih Sharing"
            whatsappMessage={whatsappMessages.sharing}
            extraChildren={sharingFeatures.map(({ label, icon }) => <FeatureRow key={label} icon={icon}>{label}</FeatureRow>)}
          >
            {sharingDurations.map(([duration, price]) => <FeatureRow key={duration} icon={Clock3} trailing={price}>{duration}</FeatureRow>)}
          </PricingCard>
          <PricingCard featured title="Plus Private" description="Ruang personal untuk penggunaan rutin dan pekerjaan serius" price="Rp 120.000" suffix="/ bulan" button="Pilih Private" note="Garansi satu bulan penuh" whatsappMessage={whatsappMessages.private}>
            {privateFeatures.map(({ label, icon }) => <FeatureRow key={label} icon={icon}>{label}</FeatureRow>)}
          </PricingCard>
        </div>
        <aside className="relative mx-auto mt-16 flex max-w-[692px] flex-col items-start justify-between gap-6 overflow-hidden rounded-[6px] border-[0.889px] border-[#ffd9bc] bg-[linear-gradient(180deg,#fff7ef_0%,#fffdfb_58%,#ffffff_100%)] p-6 sm:flex-row sm:items-center" aria-labelledby="shopee-checkout-title">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_10%,rgba(255,186,127,.34),transparent_22%),radial-gradient(circle_at_38%_0%,rgba(255,223,198,.35),transparent_28%),radial-gradient(circle_at_88%_18%,rgba(255,200,153,.16),transparent_24%),linear-gradient(135deg,rgba(255,255,255,.52)_0%,rgba(255,255,255,0)_48%)] opacity-90" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,166,92,.55),transparent)]" aria-hidden="true" />
          <div className="relative flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[6px] bg-white/80 shadow-[inset_0_0_0_.889px_rgba(255,153,72,.18)] backdrop-blur-sm">
              <img src="/shopee.svg" alt="" className="h-6 w-6" width="24" height="24" />
            </span>
            <div className="relative">
              <p className="text-sm leading-[22.96px] tracking-[-0.14px] text-[#8f5a2f]">Checkout alternatif</p>
              <h2 id="shopee-checkout-title" className="text-[20px] font-medium leading-7 tracking-[-0.2px] text-[#0d0d0d]">Lebih nyaman lewat Shopee?</h2>
              <p className="mt-1 text-sm leading-[22.96px] tracking-[-0.14px] text-[#7a6a5c]">Klik tautan di bawah untuk melanjutkan pesanan melalui marketplace.</p>
            </div>
          </div>
          <a href={SHOPEE_CHECKOUT_URL} target="_blank" rel="noreferrer" className="relative ml-[60px] inline-flex min-h-9 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ff8d46_0%,#f56f1a_100%)] px-5 text-sm font-medium leading-[22.96px] tracking-[-0.14px] text-white shadow-[0_10px_20px_rgba(245,111,26,.18)] transition-transform transition-shadow hover:-translate-y-[1px] hover:shadow-[0_14px_26px_rgba(245,111,26,.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f56f1a]/25 focus-visible:ring-offset-2 sm:ml-0">
            Checkout via Shopee <ArrowUpRight className="ml-1" size={15} strokeWidth={1.8} />
          </a>
        </aside>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="footer" className="bg-white px-5 lg:px-8" data-node-id="170:4070">
      <div className="mx-auto flex min-h-[64px] max-w-[1536px] flex-col gap-3 border-t-[0.889px] border-black/[.07] px-4 py-4 text-sm tracking-[-0.14px] text-[#0d0d0d] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-2"><BrandMark compact /><span>© 2026</span></span>
          <a href={X_PROFILE_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">X</a>
          <a href={whatsappLink(whatsappMessages.contact)} target="_blank" rel="noreferrer" className="underline underline-offset-2">WhatsApp</a>
          <a href={SHOPEE_CHECKOUT_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">Shopee</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#0d0d0d]">
      <Header />
      <main>
        <Hero />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
