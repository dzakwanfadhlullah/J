import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  Bot,
  BrainCircuit,
  ChartNoAxesColumnIncreasing,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Clock3,
  Cloud,
  Code2,
  Download,
  FileUp,
  FolderKanban,
  Gauge,
  Headphones,
  HardDrive,
  Image as ImageIcon,
  Layers3,
  Menu,
  MessageCircleQuestion,
  Mic2,
  Music2,
  Palette,
  Search,
  Scissors,
  Smartphone,
  Sparkles,
  Star,
  Tv,
  WandSparkles,
  X,
  Zap,
} from 'lucide-react'
import { siGooglegemini, siNetflix, siSpotify } from 'simple-icons'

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
  go: 'Halo kak, saya tertarik dengan paket ChatGPT Go. Bisa bantu jelaskan pilihan durasi, benefit, dan proses aktivasinya?',
  sharing: 'Halo kak, saya tertarik dengan paket Plus Sharing. Bisa bantu jelaskan pilihan durasi dan proses aktivasinya?',
  private: 'Halo kak, saya ingin pesan paket Plus Private untuk 1 bulan. Apakah saat ini masih tersedia dan bagaimana proses aktivasinya?',
  spotify: 'Halo kak, saya tertarik dengan Spotify Premium. Bisa bantu jelaskan pilihan paket, harga, dan proses aktivasinya?',
  netflix: 'Halo kak, saya tertarik berlangganan Netflix. Bisa bantu jelaskan pilihan paket, jumlah perangkat, dan harga yang tersedia?',
  gemini: 'Halo kak, saya tertarik dengan Google AI Pro untuk Gemini. Bisa bantu jelaskan benefit, masa aktif, dan proses aktivasinya?',
  capcut: 'Halo kak, saya tertarik dengan CapCut Pro. Bisa bantu jelaskan pilihan durasi, jenis akses, dan proses aktivasinya?',
  canva: 'Halo kak, saya tertarik dengan Canva Pro. Bisa bantu jelaskan pilihan durasi, benefit, dan proses aktivasinya?',
  support: 'Halo kak, saya sudah membaca FAQ di website JStar tetapi masih ada yang ingin saya tanyakan. Bisa dibantu?',
}

const supportFaqs = [
  {
    question: 'Bagaimana cara memesan?',
    answer: 'Pilih produk dan durasi yang kamu inginkan, lalu tekan tombol pada card. WhatsApp akan terbuka dengan pesan yang sudah disiapkan. Admin akan mengonfirmasi ketersediaan, pembayaran, dan proses aktivasi.',
  },
  {
    question: 'Paket ChatGPT mana yang cocok?',
    answer: 'ChatGPT Go cocok untuk penggunaan harian yang hemat. Plus Sharing cocok untuk kebutuhan fleksibel dengan beberapa pilihan durasi. Plus Private cocok jika kamu membutuhkan akses personal selama satu bulan.',
  },
  {
    question: 'Berapa lama proses aktivasi?',
    answer: 'Proses dimulai setelah pembayaran dikonfirmasi. Waktunya dapat berbeda untuk setiap produk dan kondisi stok; admin akan memberikan estimasi terbaru melalui WhatsApp.',
  },
  {
    question: 'Apakah paket memiliki garansi?',
    answer: 'Ketentuan garansi mengikuti jenis produk dan paket. Plus Private mencantumkan garansi satu bulan. Untuk paket lain, admin akan menjelaskan cakupan garansi sebelum pembayaran.',
  },
  {
    question: 'Apakah bisa menggunakan akun sendiri?',
    answer: 'Tergantung produk dan jenis akses yang dipilih. Konfirmasikan terlebih dahulu kepada admin. Jangan pernah mengirim OTP atau informasi sensitif sebelum mendapatkan instruksi yang jelas.',
  },
  {
    question: 'Pembayaran bisa melalui apa?',
    answer: 'Kamu dapat checkout melalui Shopee atau menghubungi admin lewat WhatsApp untuk pilihan pembayaran yang tersedia.',
  },
  {
    question: 'Bagaimana jika akses bermasalah?',
    answer: 'Hubungi admin melalui WhatsApp dan sertakan nama produk, waktu pembelian, serta tangkapan layar kendala. Admin akan membantu memeriksa akses sesuai ketentuan paket.',
  },
  {
    question: 'Apakah semua produk selalu tersedia?',
    answer: 'Ketersediaan dapat berubah. Sebaiknya tekan tombol produk dan konfirmasi stok kepada admin sebelum melakukan pembayaran.',
  },
]

const plusFeatures = [
  { label: 'Batas penggunaan lebih tinggi dan akses prioritas', icon: Gauge },
  { label: 'Model AI dan penalaran tingkat lanjut', icon: BrainCircuit },
  { label: 'Respons percakapan lebih cepat', icon: Zap },
  { label: 'Percakapan suara', icon: Mic2 },
  { label: 'Pembuatan gambar', icon: ImageIcon },
  { label: 'Unggah dan analisis file', icon: FileUp },
  { label: 'Riset Mendalam lebih luas', icon: Search },
  { label: 'Pembuatan dan penggunaan GPT kustom', icon: Bot },
  { label: 'Akses agen coding Codex', icon: Code2 },
]

const goFeatures = [
  { label: 'Lebih banyak akses ke model inti ChatGPT', icon: Sparkles },
  { label: 'Pembuatan gambar lebih banyak', icon: ImageIcon },
  { label: 'Unggah dan analisis lebih banyak file', icon: FileUp },
  { label: 'Akses analisis data lanjutan lebih luas', icon: ChartNoAxesColumnIncreasing },
  { label: 'Memori lebih panjang dan personal', icon: BrainCircuit },
  { label: 'Akses Projects, Tasks, dan GPT kustom', icon: FolderKanban },
]

const entertainmentServices = [
  {
    name: 'Spotify',
    sku: 'spotify_1m',
    variantOptions: [['spotify_1m', '1 bulan', 'Rp 20.000']],
    plan: 'Premium Standard',
    category: 'Musik',
    price: 'Rp 20.000',
    suffix: '/ bulan',
    description: 'Musik tanpa iklan dengan kontrol penuh dan kualitas audio lebih tinggi.',
    icon: Headphones,
    logo: 'https://cdn.simpleicons.org/spotify/1ED760',
    simpleIcon: siSpotify,
    accent: 'border-[#9bd9b1] bg-[linear-gradient(180deg,#effcf3_0%,#ffffff_72%)]',
    iconStyle: 'bg-[#1ed760] text-[#071b0e]',
    buttonStyle: 'bg-[#169c46] hover:bg-[#11833a]',
    message: whatsappMessages.spotify,
    features: [
      { label: 'Mendengarkan musik tanpa iklan', icon: Music2 },
      { label: 'Download untuk didengarkan offline', icon: Download },
      { label: 'Kualitas audio hingga sekitar 320 kbps', icon: Headphones },
      { label: 'Kontrol penuh, repeat, dan skip tanpa batas', icon: Zap },
    ],
  },
  {
    name: 'Netflix',
    sku: 'netflix_1m',
    variantOptions: [['netflix_1m', '1 bulan', 'Rp 35.000']],
    plan: 'Mobile hingga Premium',
    category: 'Streaming',
    price: 'Rp 35.000',
    suffix: '/ bulan',
    description: 'Film dan serial untuk ponsel, tablet, laptop, maupun televisi.',
    icon: Clapperboard,
    logo: 'https://cdn.simpleicons.org/netflix/E50914',
    simpleIcon: siNetflix,
    accent: 'border-[#efb6b6] bg-[linear-gradient(180deg,#fff3f3_0%,#ffffff_72%)]',
    iconStyle: 'bg-[#e50914] text-white',
    buttonStyle: 'bg-[#d80712] hover:bg-[#b9060f]',
    message: whatsappMessages.netflix,
    features: [
      { label: 'Akses katalog film dan serial Netflix', icon: Clapperboard },
      { label: 'Tonton di perangkat yang didukung', icon: Tv },
      { label: 'Download pilihan judul untuk offline', icon: Download },
      { label: 'HD, Full HD, atau Ultra HD sesuai paket', icon: Smartphone },
    ],
  },
  {
    name: 'Gemini',
    sku: 'gemini_18m',
    variantOptions: [['gemini_18m', '18 bulan', 'Rp 50.000']],
    plan: 'Google AI Pro',
    category: 'AI',
    price: 'Rp 50.000',
    suffix: '/ 18 bulan',
    description: 'Paket AI Google untuk riset, kreasi, produktivitas, dan penyimpanan cloud.',
    icon: Sparkles,
    logo: 'https://cdn.simpleicons.org/googlegemini/8E75B2',
    simpleIcon: siGooglegemini,
    accent: 'border-[#bfcaf7] bg-[linear-gradient(180deg,#f1f4ff_0%,#fbf8ff_42%,#ffffff_78%)]',
    iconStyle: 'bg-[linear-gradient(135deg,#4285f4,#9b72cb)] text-white',
    buttonStyle: 'bg-[#356dcc] hover:bg-[#285eb8]',
    message: whatsappMessages.gemini,
    features: [
      { label: 'Batas penggunaan Gemini lebih tinggi', icon: BrainCircuit },
      { label: 'Deep Research dan pembuatan video', icon: Search },
      { label: 'NotebookLM dengan batas lebih tinggi', icon: FolderKanban },
      { label: 'Gemini di Gmail, Dokumen, dan lainnya', icon: Sparkles },
      { label: 'Penyimpanan Google One hingga 5 TB', icon: HardDrive },
    ],
  },
  {
    name: 'CapCut',
    sku: 'capcut_1d',
    variantOptions: [['capcut_1d', '1 hari', 'Rp 5.000'], ['capcut_3d', '3 hari', 'Rp 10.000'], ['capcut_7d', '7 hari', 'Rp 15.000'], ['capcut_1m', '1 bulan', 'Rp 50.000']],
    plan: 'CapCut Pro',
    category: 'Video',
    price: 'Mulai Rp 5.000',
    suffix: 'sesuai durasi',
    description: 'Editing video premium dengan aset kreatif, alat AI, dan cloud storage.',
    icon: Scissors,
    logo: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/capcut/default.svg',
    accent: 'border-black/[.18] bg-[linear-gradient(180deg,#f4f4f4_0%,#ffffff_72%)]',
    iconStyle: 'bg-white text-[#111111] shadow-[inset_0_0_0_1px_rgba(0,0,0,.12)]',
    buttonStyle: 'bg-[#111111] hover:bg-[#2a2a2a]',
    message: whatsappMessages.capcut,
    note: 'Pilih durasi sesuai kebutuhanmu.',
    priceOptions: [['1 hari', 'Rp 5.000'], ['3 hari', 'Rp 10.000'], ['7 hari', 'Rp 15.000'], ['1 bulan', 'Rp 50.000']],
    features: [
      { label: 'Template dan aset premium', icon: Layers3 },
      { label: 'Efek, transisi, filter, dan alat AI lanjutan', icon: WandSparkles },
      { label: 'Editing lintas mobile, desktop, dan web', icon: Smartphone },
      { label: 'Penyimpanan cloud untuk proyek', icon: Cloud },
    ],
  },
  {
    name: 'Canva',
    sku: 'canva_1d',
    variantOptions: [['canva_1d', '1 hari', 'Rp 1.000'], ['canva_3d', '3 hari', 'Rp 2.000'], ['canva_7d', '7 hari', 'Rp 3.000'], ['canva_1m', '1 bulan', 'Rp 5.000']],
    plan: 'Canva Pro',
    category: 'Desain',
    price: 'Mulai Rp 1.000',
    suffix: 'sesuai durasi',
    description: 'Toolkit desain premium untuk konten, branding, dan produksi kreatif.',
    icon: Palette,
    logo: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/canva/default.svg',
    accent: 'border-[#a9dfe2] bg-[linear-gradient(180deg,#effcfc_0%,#f7f5ff_42%,#ffffff_78%)]',
    iconStyle: 'bg-[linear-gradient(135deg,#00c4cc,#7d2ae8)] text-white',
    buttonStyle: 'bg-[#7136c8] hover:bg-[#6029b1]',
    message: whatsappMessages.canva,
    priceOptions: [['1 hari', 'Rp 1.000'], ['3 hari', 'Rp 2.000'], ['7 hari', 'Rp 3.000'], ['1 bulan', 'Rp 5.000']],
    features: [
      { label: 'Akses 100 juta lebih aset premium', icon: ImageIcon },
      { label: 'Lebih dari 25 alat desain berbasis AI', icon: Sparkles },
      { label: 'Kit Merek untuk identitas yang konsisten', icon: Palette },
      { label: 'Ubah Ukuran dan hapus latar belakang', icon: WandSparkles },
      { label: 'Jadwalkan konten media sosial', icon: Clock3 },
    ],
  },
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

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.14, rootMargin: '0px 0px -36px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} style={{ '--reveal-delay': `${delay}ms` }} className={`${className} reveal-motion ${visible ? 'is-visible' : ''}`}>{children}</div>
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
          <nav className="absolute left-3 right-3 animate-[menu-in_.25s_cubic-bezier(.22,1,.36,1)] overflow-hidden rounded-[22px] border border-white/70 bg-white/90 p-2 shadow-[0_12px_30px_rgba(0,0,0,.12)] backdrop-blur-xl md:hidden" style={{ top: menuOffset }}>
            <a onClick={() => setMenuOpen(false)} href="#top" className="block rounded-xl px-4 py-3 text-[16px] tracking-[-0.32px] hover:bg-black/[.04]">Tentang</a>
            <a onClick={() => setMenuOpen(false)} href="#paket" className="block rounded-xl px-4 py-3 text-[16px] tracking-[-0.32px] hover:bg-black/[.04]">Paket</a>
            <a onClick={() => setMenuOpen(false)} href={SHOPEE_CHECKOUT_URL} target="_blank" rel="noreferrer" className="block rounded-xl px-4 py-3 text-[16px] tracking-[-0.32px] hover:bg-black/[.04]">Shopee</a>
            <a onClick={() => setMenuOpen(false)} href={whatsappLink(whatsappMessages.menu)} target="_blank" rel="noreferrer" className="block rounded-xl px-4 py-3 text-[16px] tracking-[-0.32px] hover:bg-black/[.04]">WhatsApp</a>
          </nav>
        )}
    </header>
  )
}

function Hero({ catalog }) {
  return (
    <section id="top" className="flex flex-col items-center px-4 pb-8 pt-[84px] text-center sm:pb-14" data-node-id="170:1743">
      <div className="hero-enter hero-enter-1 flex items-center" data-node-id="170:1748"><WorkspaceBadge /></div>
      <h1 key={catalog} className={`hero-enter hero-enter-2 mt-3 font-medium leading-none tracking-[-1.92px] text-[#0d0d0d] ${catalog === 'chatgpt' ? 'text-[48px] sm:text-[64px]' : 'text-[38px] sm:text-[58px]'}`} data-node-id="170:1751">{catalog === 'chatgpt' ? 'ChatGPT' : 'Entertainment & AI'}</h1>
      <p className="hero-enter hero-enter-3 mt-8 max-w-[560px] text-[17px] leading-7 tracking-[-0.17px] text-[#0d0d0d]" data-node-id="170:1754">Pilih akses fleksibel untuk kebutuhan pribadi, hiburan, dan pekerjaan Anda.</p>
    </section>
  )
}

function FeatureRow({ children, trailing, icon: Icon }) {
  return (
    <li className="flex min-h-[23px] items-start gap-4 text-sm leading-[22.96px] tracking-[-0.14px] text-[#0d0d0d]">
      <span className="mt-[1px] grid h-5 w-5 shrink-0 place-items-center text-[#0d0d0d]">
        {Icon && <Icon size={18} strokeWidth={2} aria-hidden="true" />}
      </span>
      <span className="flex min-w-0 flex-1 items-start justify-between gap-4"><span>{children}</span>{trailing && <span className="shrink-0 font-medium">{trailing}</span>}</span>
    </li>
  )
}

function PricingCard({ title, description, price, suffix, button, children, note, whatsappMessage, featured = false, extraLabel, extraChildren, sku, variantOptions, onCheckout }) {
  return (
    <article className={`flex min-h-[758px] w-full max-w-[334px] flex-col overflow-hidden border-[2.5px] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,0,0,.10)] ${featured ? 'rounded-[14px] border-[#8fc3fa] bg-[linear-gradient(180deg,#e8f4ff_0%,#f2f8ff_38%,#ffffff_82%)] shadow-[0_14px_36px_rgba(47,128,237,.08)]' : 'rounded-[6px] border-black/[.16] bg-white'}`} data-node-id={featured ? '170:1939' : '170:1866'}>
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
          <button type="button" onClick={() => onCheckout?.({ sku, title, variantOptions, whatsappMessage })} className={`flex min-h-9 w-full items-center justify-center rounded-full px-5 text-sm font-medium leading-[22.96px] tracking-[-0.14px] text-white transition-colors ${featured ? 'bg-[#2f80ed] hover:bg-[#2473dc]' : 'bg-[#0d0d0d] hover:bg-[#252525]'}`}>
            {button}<ArrowUpRight className="ml-1" size={15} strokeWidth={1.8} />
          </button>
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

function GoPricingCard({ onCheckout }) {
  return (
    <PricingCard
      title="ChatGPT Go"
      description="Akses hemat untuk aktivitas AI sehari-hari yang lebih leluasa"
      price="Mulai Rp 8.000"
      suffix="/ hari"
      button="Pilih Go"
      whatsappMessage={whatsappMessages.go}
      sku="chatgpt_go_1d"
      variantOptions={[['chatgpt_go_1d', '1 hari', 'Rp 8.000'], ['chatgpt_go_3d', '3 hari', 'Rp 16.000'], ['chatgpt_go_7d', '7 hari', 'Rp 20.000'], ['chatgpt_go_14d', '2 minggu', 'Rp 25.000'], ['chatgpt_go_1m', '1 bulan', 'Rp 30.000']]}
      onCheckout={onCheckout}
      extraChildren={goFeatures.map(({ label, icon }) => <FeatureRow key={label} icon={icon}>{label}</FeatureRow>)}
    >
      {sharingDurations.map(([duration, price]) => <FeatureRow key={duration} icon={Clock3} trailing={price}>{duration}</FeatureRow>)}
    </PricingCard>
  )
}

function SharingPricingCard({ onCheckout }) {
  return (
    <PricingCard
      title="Plus Sharing"
      description="Akses Plus fleksibel untuk tugas dan proyek sehari-hari"
      price="Mulai Rp 8.000"
      suffix="/ hari"
      button="Pilih Sharing"
      whatsappMessage={whatsappMessages.sharing}
      sku="chatgpt_plus_sharing_1d"
      variantOptions={[['chatgpt_plus_sharing_1d', '1 hari', 'Rp 8.000'], ['chatgpt_plus_sharing_3d', '3 hari', 'Rp 16.000'], ['chatgpt_plus_sharing_7d', '7 hari', 'Rp 20.000'], ['chatgpt_plus_sharing_14d', '2 minggu', 'Rp 25.000'], ['chatgpt_plus_sharing_1m', '1 bulan', 'Rp 30.000']]}
      onCheckout={onCheckout}
      extraChildren={plusFeatures.filter(({ icon }) => icon !== Code2).map(({ label, icon }) => <FeatureRow key={label} icon={icon}>{label}</FeatureRow>)}
    >
      {sharingDurations.map(([duration, price]) => <FeatureRow key={duration} icon={Clock3} trailing={price}>{duration}</FeatureRow>)}
    </PricingCard>
  )
}

function PrivatePricingCard({ onCheckout }) {
  return (
    <PricingCard featured title="Plus Private" description="Ruang personal untuk penggunaan rutin dan pekerjaan serius" price="Rp 150.000" suffix="/ bulan" button="Pilih Private" note="Garansi satu bulan penuh" whatsappMessage={whatsappMessages.private} sku="chatgpt_plus_private_1m" variantOptions={[['chatgpt_plus_private_1m', '1 bulan', 'Rp 150.000']]} onCheckout={onCheckout}>
      {plusFeatures.map(({ label, icon }) => <FeatureRow key={label} icon={icon}>{label}</FeatureRow>)}
    </PricingCard>
  )
}

function ServiceCard({ service, onCheckout }) {
  return (
    <article className={`mx-auto flex min-h-[600px] w-[min(334px,calc(100vw-40px))] max-w-none flex-col overflow-hidden rounded-[14px] border-[2.5px] bg-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,0,0,.10)] md:w-full ${service.accent}`}>
      <div className="flex min-h-[226px] flex-col gap-5 border-b border-black/[.08] px-3.5 pb-5 pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className={`relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[11px] ${service.iconStyle}`}>
              {service.simpleIcon ? <svg viewBox="0 0 24 24" className="absolute h-7 w-7" aria-hidden="true"><path d={service.simpleIcon.path} fill="currentColor" /></svg> : <img src={service.logo} alt={`${service.name} logo`} className="absolute h-7 w-7 object-contain" loading="lazy" />}
            </span>
            <div>
              <h2 className="text-[22px] font-medium leading-7 tracking-[-0.3px] text-[#0d0d0d]">{service.name}</h2>
              <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#666]">{service.category}</p>
            </div>
          </div>
          <span className="whitespace-nowrap rounded-full bg-white/70 px-2 py-1 text-[8px] font-medium text-[#555] shadow-sm">{service.plan}</span>
        </div>
        <p className="min-h-14 text-[14px] leading-[22px] tracking-[-0.1px] text-[#303030]">{service.description}</p>
        <div className="mt-auto flex items-end gap-2">
          <span className="text-[24px] font-medium leading-7 tracking-[-0.4px] text-[#0d0d0d]">{service.price}</span>
          <span className="pb-0.5 text-sm text-[#666]">{service.suffix}</span>
        </div>
        <button type="button" onClick={() => onCheckout?.({ sku: service.variantOptions?.[0]?.[0] || service.sku, title: service.name, variantOptions: service.variantOptions, whatsappMessage: service.message })} className={`flex min-h-9 w-full items-center justify-center rounded-full px-5 text-sm font-medium leading-[22.96px] tracking-[-0.14px] text-white transition-colors ${service.buttonStyle}`}>
          Pilih {service.name} <ArrowUpRight className="ml-1" size={15} strokeWidth={1.8} />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-6">
        {service.priceOptions && (
          <div className="border-b border-black/[.08] pb-5">
            <div className="border-b border-black/[.08] py-[18px] text-center text-sm font-semibold leading-[22.96px] tracking-[-0.14px] text-[#0d0d0d]">Pilih durasi:</div>
            <ul className="mt-4 flex flex-col gap-2">
              {service.priceOptions.map(([duration, price]) => <FeatureRow key={duration} icon={Clock3} trailing={price}>{duration}</FeatureRow>)}
            </ul>
          </div>
        )}
        <div className="border-b border-black/[.08] py-[18px] text-center text-sm font-semibold leading-[22.96px] tracking-[-0.14px] text-[#0d0d0d]">Yang kamu dapatkan</div>
        <ul className="mt-5 flex flex-col gap-3">
          {service.features.map(({ label, icon }) => <FeatureRow key={label} icon={icon}>{label}</FeatureRow>)}
        </ul>
        {service.note && <p className="mt-auto pt-6 text-xs leading-5 text-[#666]">{service.note}</p>}
      </div>
    </article>
  )
}

const pricingCards = [
  { label: 'ChatGPT Go', Component: GoPricingCard },
  { label: 'Plus Sharing', Component: SharingPricingCard },
  { label: 'Plus Private', Component: PrivatePricingCard },
]

const entertainmentCards = entertainmentServices.map((service) => ({
  label: service.name,
  Component: ({ onCheckout }) => <ServiceCard service={service} onCheckout={onCheckout} />,
}))

function MobilePricingCarousel({ cards = pricingCards, ariaLabel = 'Pilihan paket ChatGPT', onCheckout }) {
  const trackRef = useRef(null)
  const pauseUntilRef = useRef(0)
  const scrollFrameRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const pauseAutoPlay = () => {
    pauseUntilRef.current = Date.now() + 8000
  }

  const goTo = (index, userInitiated = false) => {
    const nextIndex = (index + cards.length) % cards.length
    const track = trackRef.current
    const slide = track?.children[nextIndex]
    if (userInitiated) pauseAutoPlay()
    if (track && slide) track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' })
    setActiveIndex(nextIndex)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return
      setActiveIndex((current) => {
        const nextIndex = (current + 1) % cards.length
        const track = trackRef.current
        const slide = track?.children[nextIndex]
        if (track && slide) track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' })
        return nextIndex
      })
    }, 3600)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => () => {
    if (scrollFrameRef.current) window.cancelAnimationFrame(scrollFrameRef.current)
  }, [])

  const handleScroll = () => {
    if (scrollFrameRef.current) window.cancelAnimationFrame(scrollFrameRef.current)
    scrollFrameRef.current = window.requestAnimationFrame(() => {
      const track = trackRef.current
      if (!track?.clientWidth) return
      setActiveIndex(Math.min(cards.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth))))
    })
  }

  return (
    <div className="md:hidden" aria-roledescription="carousel" aria-label={ariaLabel}>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={pauseAutoPlay}
        onFocusCapture={pauseAutoPlay}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map(({ label, Component }, index) => (
          <div key={label} className="flex w-full shrink-0 snap-center justify-center px-0.5" aria-label={`${label}, ${index + 1} dari ${cards.length}`}>
            <Component onCheckout={onCheckout} />
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <button type="button" onClick={() => goTo(activeIndex - 1, true)} className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-[#0d0d0d] shadow-sm transition-colors hover:bg-[#f5f5f5]" aria-label="Paket sebelumnya">
          <ChevronLeft size={18} strokeWidth={2} />
        </button>
        <div className="flex items-center gap-2" aria-label={`Paket ${activeIndex + 1} dari ${cards.length}`}>
          {cards.map(({ label }, index) => (
            <button key={label} type="button" onClick={() => goTo(index, true)} className={`h-2 rounded-full transition-all duration-300 ${activeIndex === index ? 'w-6 bg-[#0d0d0d]' : 'w-2 bg-black/20 hover:bg-black/35'}`} aria-label={`Tampilkan ${label}`} aria-current={activeIndex === index ? 'true' : undefined} />
          ))}
        </div>
        <button type="button" onClick={() => goTo(activeIndex + 1, true)} className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-[#0d0d0d] shadow-sm transition-colors hover:bg-[#f5f5f5]" aria-label="Paket berikutnya">
          <ChevronRight size={18} strokeWidth={2} />
        </button>
      </div>
      <div className="mx-auto mt-2 h-[2px] w-24 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
        <span key={activeIndex} className="block h-full w-full origin-left animate-[carousel-progress_3.6s_linear] rounded-full bg-[#0d0d0d]/70" />
      </div>
      <p className="mt-2 text-center text-xs text-[#707070]" aria-live="polite">Geser atau pilih paket · {cards[activeIndex].label}</p>
    </div>
  )
}

function Pricing({ catalog, setCatalog, onCheckout }) {
  return (
    <section id="paket" className="px-5 pb-28 pt-0 lg:px-8" data-node-id="170:1758">
      <div className="mx-auto max-w-[1408px]">
        <div className="mb-8 flex justify-center" data-node-id="170:1763">
          <div className="relative grid w-full max-w-[560px] grid-cols-2 rounded-[9px] bg-[#f2f2f2] p-[7px] text-sm">
            <span className={`pointer-events-none absolute bottom-[7px] left-[7px] top-[7px] w-[calc(50%-7px)] rounded-[7px] bg-white shadow-[0_1px_2px_rgba(0,0,0,.08)] transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${catalog === 'entertainment' ? 'translate-x-full' : 'translate-x-0'}`} aria-hidden="true" />
            <button type="button" onClick={() => setCatalog('chatgpt')} aria-pressed={catalog === 'chatgpt'} className={`relative z-10 flex h-11 items-center justify-center rounded-[7px] transition-colors ${catalog === 'chatgpt' ? 'font-medium text-[#0d0d0d]' : 'text-[#5d5d5d]'}`}>ChatGPT</button>
            <button type="button" onClick={() => setCatalog('entertainment')} aria-pressed={catalog === 'entertainment'} className={`relative z-10 flex h-11 items-center justify-center rounded-[7px] transition-colors ${catalog === 'entertainment' ? 'font-medium text-[#0d0d0d]' : 'text-[#5d5d5d]'}`}>Entertainment &amp; AI</button>
          </div>
        </div>
        {catalog === 'chatgpt' ? (
          <div key="chatgpt" className="animate-[catalog-in_.35s_ease-out]">
            <MobilePricingCarousel onCheckout={onCheckout} />
            <div className="hidden items-stretch justify-center gap-6 md:flex md:flex-wrap xl:flex-nowrap" data-node-id="170:1784">
              {pricingCards.map(({ label, Component }, index) => <Reveal key={label} className="shrink-0" delay={index * 80}><Component onCheckout={onCheckout} /></Reveal>)}
            </div>
          </div>
        ) : (
          <div key="entertainment" className="animate-[catalog-in_.35s_ease-out]">
            <p className="mx-auto mb-8 max-w-[640px] text-center text-sm leading-6 text-[#666]">Pilih layanan hiburan, kreativitas, dan AI yang ingin kamu gunakan.</p>
            <MobilePricingCarousel cards={entertainmentCards} ariaLabel="Pilihan Entertainment dan AI" onCheckout={onCheckout} />
            <div className="hidden items-stretch justify-center gap-3 md:flex md:flex-nowrap" data-node-id="entertainment-cards">
              {entertainmentCards.map(({ label, Component }, index) => <Reveal key={label} className="min-w-0 flex-1" delay={index * 80}><Component onCheckout={onCheckout} /></Reveal>)}
            </div>
          </div>
        )}
        <Reveal className="mx-auto mt-16 max-w-[692px]">
        <aside className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[6px] border-[0.889px] border-[#ffd9bc] bg-[linear-gradient(180deg,#fff7ef_0%,#fffdfb_58%,#ffffff_100%)] p-6 sm:flex-row sm:items-center" aria-labelledby="shopee-checkout-title">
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
        </Reveal>
      </div>
    </section>
  )
}

function CheckoutModal({ selection, onClose }) {
  const [sku, setSku] = useState(selection?.sku || '')
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setSku(selection?.sku || '')
    setError('')
  }, [selection])

  useEffect(() => {
    if (!selection) return undefined
    const close = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [selection, onClose])

  if (!selection) return null
  const options = selection.variantOptions || [[selection.sku, 'Paket pilihan', '']]

  const submit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const params = new URLSearchParams(window.location.search)
      const response = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sku, customer: form, source: params.get('source') || 'website', source_post_id: params.get('post_id') || null }),
      })
      const body = await response.json()
      if (!response.ok || !body.payment_url) throw new Error(body.error || 'Checkout belum tersedia')
      window.location.assign(body.payment_url)
    } catch (submitError) {
      setError(submitError.message || 'Checkout gagal dimulai')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[70] grid place-items-end bg-black/25 p-0 backdrop-blur-[2px] sm:place-items-center sm:p-5" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="checkout-title" className="max-h-[92vh] w-full overflow-y-auto rounded-t-[24px] border border-black/10 bg-white p-5 shadow-[0_28px_90px_rgba(0,0,0,.24)] sm:max-w-[480px] sm:rounded-[24px] sm:p-6">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[.08em] text-[#777]">Checkout aman</p>
            <h2 id="checkout-title" className="mt-1 text-[25px] font-medium tracking-[-.5px]">{selection.title}</h2>
          </div>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-[#f2f2f2]" aria-label="Tutup checkout"><X size={17} /></button>
        </div>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">Pilih durasi
            <select value={sku} onChange={(event) => setSku(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-black/15 bg-white px-3 text-sm outline-none focus:border-black/40">
              {options.map(([value, label, price]) => <option key={value} value={value}>{label}{price ? ` · ${price}` : ''}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">Nama
            <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-black/15 px-3 text-sm outline-none focus:border-black/40" placeholder="Nama pembeli" autoComplete="name" />
          </label>
          <label className="block text-sm font-medium">Email
            <input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-black/15 px-3 text-sm outline-none focus:border-black/40" placeholder="nama@email.com" autoComplete="email" />
          </label>
          <label className="block text-sm font-medium">WhatsApp
            <input required value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-black/15 px-3 text-sm outline-none focus:border-black/40" placeholder="08xxxxxxxxxx" inputMode="tel" autoComplete="tel" />
          </label>
          {error && <p role="alert" className="rounded-xl bg-[#fff2ef] px-3 py-2.5 text-sm text-[#a23622]">{error}</p>}
          <button disabled={submitting} type="submit" className="flex h-11 w-full items-center justify-center rounded-full bg-[#111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#292929] disabled:cursor-wait disabled:opacity-60">{submitting ? 'Menyiapkan pembayaran…' : 'Lanjut ke pembayaran'} <ArrowUpRight className="ml-1" size={15} /></button>
          <a href={whatsappLink(selection.whatsappMessage || whatsappMessages.contact)} target="_blank" rel="noreferrer" className="flex h-10 w-full items-center justify-center rounded-full border border-black/15 px-4 text-sm font-medium text-[#333]">Pesan manual via WhatsApp</a>
          <p className="text-center text-xs leading-5 text-[#777]">Pembayaran diproses melalui Pakasir. Jangan menutup halaman status setelah membayar.</p>
        </form>
      </section>
    </div>
  )
}

function OrderStatusPage() {
  const [state, setState] = useState({ loading: true, order: null, error: '' })
  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('token')
    if (!token) { setState({ loading: false, order: null, error: 'Token order tidak ditemukan.' }); return undefined }
    let stopped = false
    let timer
    const load = async () => {
      try {
        const response = await fetch(`/api/orders/status?token=${encodeURIComponent(token)}`, { cache: 'no-store' })
        const body = await response.json()
        if (!response.ok) throw new Error(body.error || 'Status order tidak tersedia')
        if (stopped) return
        setState({ loading: false, order: body.order, error: '' })
        if (!['FULFILLED', 'FAILED', 'REFUNDED', 'EXPIRED'].includes(body.order.status)) timer = window.setTimeout(load, 3500)
      } catch (error) {
        if (!stopped) setState({ loading: false, order: null, error: error.message })
      }
    }
    load()
    return () => { stopped = true; if (timer) window.clearTimeout(timer) }
  }, [])

  const order = state.order
  const paid = order && ['FULFILLMENT_PENDING', 'FULFILLED', 'PAID'].includes(order.status)
  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f6f6] px-5 py-12">
      <section className="w-full max-w-[560px] rounded-[24px] border border-black/10 bg-white p-6 shadow-[0_18px_60px_rgba(0,0,0,.08)] sm:p-8">
        <BrandMark />
        {state.loading && <p className="mt-8 text-sm text-[#666]">Memeriksa pembayaran…</p>}
        {state.error && <div className="mt-8"><h1 className="text-2xl font-medium">Status belum tersedia</h1><p className="mt-3 text-sm leading-6 text-[#666]">{state.error}</p></div>}
        {order && <>
          <div className="mt-8 flex items-center gap-3"><span className={`h-2.5 w-2.5 rounded-full ${paid ? 'bg-[#23a45d]' : 'bg-[#e9a62e]'}`} /><p className="text-sm font-medium">{order.status.replaceAll('_', ' ')}</p></div>
          <h1 className="mt-3 text-[30px] font-medium tracking-[-.7px]">{paid ? 'Pembayaran diterima' : 'Menunggu pembayaran'}</h1>
          <div className="mt-6 rounded-2xl bg-[#f5f5f5] p-4 text-sm leading-6"><p className="font-medium">{order.product_name} · {order.variant_name}</p><p className="text-[#666]">Order {order.order_id}</p><p className="text-[#666]">Rp {Number(order.amount).toLocaleString('id-ID')}</p></div>
          {order.delivery_message && <div className="mt-4 rounded-2xl border border-[#b9dfc9] bg-[#f1fbf5] p-4"><p className="text-xs font-semibold uppercase tracking-[.08em] text-[#247346]">Akses siap</p><p className="mt-2 whitespace-pre-wrap text-sm leading-6">{order.delivery_message}</p></div>}
          {!order.delivery_message && paid && <p className="mt-5 text-sm leading-6 text-[#666]">Pesanan sedang disiapkan. Halaman ini memperbarui status secara otomatis.</p>}
        </>}
        <div className="mt-8 flex flex-wrap gap-3"><a href="/" className="inline-flex h-10 items-center rounded-full border border-black/15 px-4 text-sm font-medium">Kembali ke katalog</a><a href={whatsappLink(whatsappMessages.support)} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-full bg-[#111] px-4 text-sm font-medium text-white">Butuh bantuan</a></div>
      </section>
    </main>
  )
}

function SupportChatbot() {
  const [open, setOpen] = useState(false)
  const [activeQuestion, setActiveQuestion] = useState(null)

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <>
      {open && (
        <section id="support-chat-panel" role="dialog" aria-modal="false" aria-labelledby="support-chat-title" className="fixed bottom-[86px] right-4 z-50 flex max-h-[min(640px,calc(100vh-112px))] w-[min(370px,calc(100vw-32px))] animate-[chat-panel-in_.28s_cubic-bezier(.22,1,.36,1)] flex-col overflow-hidden rounded-[24px] border border-black/10 bg-white/95 shadow-[0_24px_70px_rgba(0,0,0,.18)] backdrop-blur-2xl sm:right-5">
          <header className="flex items-center justify-between border-b border-black/[.07] bg-[linear-gradient(180deg,#ffffff_0%,#f7f7f7_100%)] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-[13px] bg-[#111] text-white shadow-sm"><MessageCircleQuestion size={20} strokeWidth={1.9} /></span>
              <div>
                <h2 id="support-chat-title" className="text-sm font-semibold text-[#0d0d0d]">Tanya JStar</h2>
                <p className="flex items-center gap-1.5 text-xs text-[#666]"><span className="h-1.5 w-1.5 rounded-full bg-[#22a559]" /> Bantuan cepat</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="grid h-8 w-8 place-items-center rounded-full text-[#555] transition-colors hover:bg-black/[.06] hover:text-black" aria-label="Tutup bantuan"><X size={17} strokeWidth={1.8} /></button>
          </header>

          <div className="overflow-y-auto px-3.5 py-4">
            <div className="mb-4 max-w-[90%] rounded-[16px] rounded-tl-[5px] bg-[#f2f2f2] px-3.5 py-3 text-[13px] leading-5 text-[#333]">Halo! Pilih pertanyaan di bawah untuk mendapatkan jawaban cepat.</div>
            <div className="flex flex-col gap-2">
              {supportFaqs.map(({ question, answer }, index) => {
                const expanded = activeQuestion === index
                return (
                  <div key={question} className={`overflow-hidden rounded-[14px] border transition-colors ${expanded ? 'border-black/15 bg-[#fafafa]' : 'border-black/[.08] bg-white hover:border-black/15'}`}>
                    <button type="button" onClick={() => setActiveQuestion(expanded ? null : index)} className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left text-[13px] font-medium leading-5 text-[#171717]" aria-expanded={expanded}>
                      <span>{question}</span>
                      <ChevronRight className={`shrink-0 transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`} size={16} strokeWidth={1.8} />
                    </button>
                    {expanded && <p className="animate-[chat-answer-in_.22s_ease-out] border-t border-black/[.06] px-3.5 pb-3 pt-2.5 text-[12.5px] leading-5 text-[#5b5b5b]">{answer}</p>}
                  </div>
                )
              })}
            </div>
          </div>

          <footer className="border-t border-black/[.07] bg-white px-3.5 py-3">
            <a href={whatsappLink(whatsappMessages.support)} target="_blank" rel="noreferrer" className="flex min-h-10 w-full items-center justify-center rounded-full bg-[#111] px-4 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 hover:bg-[#272727]">
              Tanya admin di WhatsApp <ArrowUpRight className="ml-1" size={15} strokeWidth={1.8} />
            </a>
          </footer>
        </section>
      )}

      <button type="button" onClick={() => setOpen((current) => !current)} aria-expanded={open} aria-controls="support-chat-panel" className="fixed bottom-5 right-4 z-50 inline-flex h-[54px] items-center justify-center gap-2 rounded-full bg-[#111] px-[17px] text-white shadow-[0_14px_36px_rgba(0,0,0,.24)] transition-[transform,box-shadow,background] duration-300 hover:-translate-y-0.5 hover:bg-[#252525] hover:shadow-[0_18px_42px_rgba(0,0,0,.28)] sm:right-5">
        {open ? <X size={21} strokeWidth={1.9} /> : <MessageCircleQuestion size={22} strokeWidth={1.9} />}
        <span className="hidden text-sm font-medium sm:inline">{open ? 'Tutup' : 'Tanya JStar'}</span>
      </button>
    </>
  )
}

function Footer() {
  return (
    <footer id="footer" className="bg-white px-5 lg:px-8" data-node-id="170:4070">
      <Reveal className="mx-auto max-w-[1536px]">
      <div className="flex min-h-[64px] flex-col gap-3 border-t-[0.889px] border-black/[.07] px-4 py-4 text-sm tracking-[-0.14px] text-[#0d0d0d] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-2"><BrandMark compact /><span>© 2026</span></span>
          <a href={X_PROFILE_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">X</a>
          <a href={whatsappLink(whatsappMessages.contact)} target="_blank" rel="noreferrer" className="underline underline-offset-2">WhatsApp</a>
          <a href={SHOPEE_CHECKOUT_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">Shopee</a>
        </div>
      </div>
      </Reveal>
    </footer>
  )
}

export default function App() {
  const [catalog, setCatalog] = useState('chatgpt')
  const [checkoutSelection, setCheckoutSelection] = useState(null)

  if (typeof window !== 'undefined' && window.location.pathname === '/order') return <OrderStatusPage />

  return (
    <div className="min-h-screen bg-white text-[#0d0d0d]">
      <Header />
      <main>
        <Hero catalog={catalog} />
        <Pricing catalog={catalog} setCatalog={setCatalog} onCheckout={setCheckoutSelection} />
      </main>
      <Footer />
      <SupportChatbot />
      <CheckoutModal selection={checkoutSelection} onClose={() => setCheckoutSelection(null)} />
    </div>
  )
}
