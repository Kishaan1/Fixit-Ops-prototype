import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  Captions,
  CheckCircle2,
  Mail,
  Maximize2,
  Menu,
  Pause,
  Play,
  Search,
  Snowflake,
  Sparkles,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from 'lucide-react'
import { api, errorMessage } from '../../lib/api'
import { useAuth } from '../../lib/auth'

interface TrackedRepair {
  code: string
  status: string
  statusLabel: string
  deviceBrand: string
  deviceModel: string
  updatedAt: string
}

const TRACK_STEPS = [
  { key: 'NEW_REQUEST', label: 'Intake' },
  { key: 'AWAITING_INSPECTION', label: 'Inspection' },
  { key: 'ESTIMATE_PREPARED', label: 'Estimate' },
  { key: 'REPAIR_IN_PROGRESS', label: 'Repairing' },
  { key: 'QUALITY_CHECK', label: 'Quality Check' },
  { key: 'DELIVERED', label: 'Delivered' },
]

function stepIndexForStatus(status: string): number {
  if (['NEW_REQUEST', 'DEVICE_RECEIVED'].includes(status)) return 0
  if (['AI_DIAGNOSIS_COMPLETED', 'AWAITING_INSPECTION'].includes(status)) return 1
  if (['ESTIMATE_PREPARED', 'AWAITING_OWNER_APPROVAL', 'AWAITING_CUSTOMER_APPROVAL'].includes(status)) return 2
  if (['PARTS_ORDERED', 'REPAIR_IN_PROGRESS'].includes(status)) return 3
  if (['QUALITY_CHECK', 'COMPLETED', 'READY_FOR_PICKUP'].includes(status)) return 4
  if (status === 'DELIVERED') return 5
  return 0
}

const SERVICES = [
  {
    title: 'Smartphone Repair',
    description: 'Cracked displays, battery issues and smartphone hardware repairs.',
    image: '/christmas/service-smartphone.jpg',
    tag: 'Mobile Care',
  },
  {
    title: 'Laptop Repair',
    description: 'Laptop diagnostics, hardware repairs and software troubleshooting.',
    image: '/christmas/service-laptop.jpg',
    tag: 'Laptop Bench',
  },
  {
    title: 'Electronics Repair',
    description: 'Tablet repairs, charging issues and other electronic device services.',
    image: '/christmas/service-electronics.jpg',
    tag: 'Multi-Device',
  },
] as const

const EXPERIENCE_HIGHLIGHTS = [
  'Device Inspection',
  'Professional Diagnosis',
  'Quality-Focused Repairs',
  'Final Quality Testing',
] as const

const SNOWFLAKES = [
  { left: '6%', delay: '0s', duration: '12s', size: 'h-3 w-3' },
  { left: '16%', delay: '2.8s', duration: '14s', size: 'h-2.5 w-2.5' },
  { left: '28%', delay: '1s', duration: '11s', size: 'h-3.5 w-3.5' },
  { left: '42%', delay: '4.2s', duration: '15s', size: 'h-2.5 w-2.5' },
  { left: '56%', delay: '1.8s', duration: '12.5s', size: 'h-3 w-3' },
  { left: '69%', delay: '4.8s', duration: '13.5s', size: 'h-3.5 w-3.5' },
  { left: '81%', delay: '0.6s', duration: '11.5s', size: 'h-2.5 w-2.5' },
  { left: '92%', delay: '3.2s', duration: '14s', size: 'h-3 w-3' },
]

const STARS = [
  { top: '6%', left: '12%', delay: '0s' },
  { top: '10%', left: '31%', delay: '1.2s' },
  { top: '8%', left: '48%', delay: '2.1s' },
  { top: '14%', left: '64%', delay: '0.7s' },
  { top: '7%', left: '82%', delay: '1.8s' },
  { top: '26%', left: '16%', delay: '2.6s' },
  { top: '38%', left: '91%', delay: '0.4s' },
  { top: '55%', left: '7%', delay: '1.5s' },
  { top: '72%', left: '93%', delay: '2.3s' },
]

function FixitChristmasLogo() {
  return (
    <a href="#home" className="inline-flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#D8B66B] to-[#B8323C] text-white shadow-md">
        <Wrench className="h-4 w-4" />
        <svg
          viewBox="0 0 24 18"
          className="absolute -right-1.5 -top-2.5 h-4 w-5 drop-shadow"
          aria-hidden="true"
        >
          <path d="M3 14 C6 4, 14 2, 20 8 L17 14 Z" fill="#B8323C" />
          <rect x="2" y="13" width="16" height="3.5" rx="1.75" fill="#F7FAFF" />
          <circle cx="20.5" cy="8.5" r="2.2" fill="#F7FAFF" />
        </svg>
      </span>
      <span className="text-base font-extrabold tracking-tight text-[#F7FAFF]">
        FIXIT <span className="text-[#D8B66B]">OPS</span>
      </span>
    </a>
  )
}

function SantaSleighSky() {
  const sparkles = [
    { x: 0, y: 18, r: 'h-1 w-1', op: 'opacity-25' },
    { x: 14, y: 24, r: 'h-1.5 w-1.5', op: 'opacity-40' },
    { x: 26, y: 14, r: 'h-1 w-1', op: 'opacity-50' },
    { x: 38, y: 22, r: 'h-1.5 w-1.5', op: 'opacity-65' },
    { x: 52, y: 17, r: 'h-2 w-2', op: 'opacity-80' },
    { x: 64, y: 25, r: 'h-1 w-1', op: 'opacity-70' },
    { x: 76, y: 19, r: 'h-1.5 w-1.5', op: 'opacity-90' },
  ]
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-12 z-10 h-32 overflow-hidden sm:top-14"
    >
      <div className="fixit-santa-flight flex items-center gap-1">
        {/* Twinkling Golden Stardust Trail */}
        <div className="relative h-10 w-24 shrink-0">
          {sparkles.map((sp, i) => (
            <span
              key={i}
              className={`absolute rounded-full bg-[#D8B66B] shadow-[0_0_8px_#D8B66B] ${sp.r} ${sp.op}`}
              style={{ left: `${sp.x}px`, top: `${sp.y}px` }}
            />
          ))}
        </div>

        {/* Detailed Ornate Sleigh, Santa & 4 Leaping Reindeer */}
        <svg
          viewBox="0 0 360 88"
          className="h-16 w-64 drop-shadow-[0_0_14px_rgba(216,182,107,0.5)] sm:h-20 sm:w-80"
        >
          <defs>
            <linearGradient id="sleighGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5DE9E" />
              <stop offset="100%" stopColor="#C89B42" />
            </linearGradient>
          </defs>

          {/* Gift Sack behind Santa */}
          <path
            d="M24 44 C20 30, 32 22, 44 28 C50 31, 52 40, 48 48 Z"
            fill="#14233C"
            stroke="url(#sleighGold)"
            strokeWidth="1.4"
          />

          {/* Santa seated in sleigh */}
          <path
            d="M44 48 C44 35, 51 28, 60 28 C67 28, 72 34, 72 46 Z"
            fill="#B8323C"
          />
          {/* Santa waving arm */}
          <path
            d="M66 34 C72 28, 77 23, 80 18"
            fill="none"
            stroke="#B8323C"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <circle cx="80.5" cy="17.5" r="2.2" fill="#F7FAFF" />
          {/* Santa Head + Beard + Hat */}
          <circle cx="58" cy="23" r="5.2" fill="#F7DFC9" />
          <path d="M53 24 C55 31, 63 31, 64 24 Z" fill="#F7FAFF" />
          <path d="M52 20 C54 11, 62 10, 66 17 L64 21 Z" fill="#B8323C" />
          <rect x="51.5" y="19" width="13.5" height="2.6" rx="1.3" fill="#F7FAFF" />
          <circle cx="67" cy="17" r="2" fill="#F7FAFF" />

          {/* Ornate Sleigh Body & Curved Runners */}
          <path
            d="M16 46 C20 58, 34 62, 74 58 C84 56, 88 46, 84 40 C79 38, 74 44, 68 46 L34 46 C26 46, 22 40, 18 42 Z"
            fill="#0A1426"
            stroke="url(#sleighGold)"
            strokeWidth="1.8"
          />
          <path
            d="M10 62 C22 70, 56 70, 86 62 C93 60, 96 54, 92 50"
            fill="none"
            stroke="url(#sleighGold)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M34 59 L32 66 M68 58 L67 65" stroke="url(#sleighGold)" strokeWidth="1.8" />

          {/* Golden Reins */}
          <path
            d="M83 45 Q150 50 326 32"
            fill="none"
            stroke="url(#sleighGold)"
            strokeWidth="1.1"
            strokeOpacity="0.85"
          />

          {/* 4 Graceful Leaping Reindeer */}
          {[
            { x: 126, y: 26, lead: false },
            { x: 180, y: 21, lead: false },
            { x: 236, y: 24, lead: false },
            { x: 292, y: 18, lead: true },
          ].map((r, idx) => (
            <g
              key={r.x}
              transform={`translate(${r.x}, ${r.y}) rotate(${idx % 2 === 0 ? -6 : -3})`}
            >
              {/* Torso */}
              <path
                d="M6 20 C12 13, 28 13, 35 19 C32 25, 16 26, 6 20 Z"
                fill="#0B1528"
                stroke="#D8B66B"
                strokeWidth="0.9"
              />
              {/* Neck & Head */}
              <path
                d="M30 17 C34 11, 38 7, 42 5 L47 7 L42 11 C39 14, 36 18, 34 20 Z"
                fill="#0B1528"
                stroke="#D8B66B"
                strokeWidth="0.8"
              />
              {/* Branching Antlers */}
              <path
                d="M39 6 L37 0 M37 2 L34 1 M40 6 L43 1"
                fill="none"
                stroke="url(#sleighGold)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Leaping Front & Back Legs */}
              <path
                d="M10 22 L2 29 M14 23 L8 31 M29 21 L38 28 M32 20 L42 24"
                fill="none"
                stroke="#0B1528"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <path
                d="M10 22 L2 29 M29 21 L38 28"
                fill="none"
                stroke="#D8B66B"
                strokeWidth="0.7"
                strokeOpacity="0.6"
              />
              {/* Tail */}
              <path d="M6 19 L2 16" stroke="#D8B66B" strokeWidth="1.4" strokeLinecap="round" />
              {/* Glowing Red Nose on Lead Reindeer */}
              {r.lead && (
                <circle
                  cx="47.5"
                  cy="7.5"
                  r="2.2"
                  fill="#FF3B4E"
                  className="drop-shadow-[0_0_6px_#FF3B4E]"
                />
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function ChristmasLanding() {
  const { user } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [repairCodeInput, setRepairCodeInput] = useState('')
  const [tracked, setTracked] = useState<TrackedRepair | null>(null)
  const [trackError, setTrackError] = useState<string | null>(null)
  const [tracking, setTracking] = useState(false)

  const [emailInput, setEmailInput] = useState('')
  const [newsletterNote, setNewsletterNote] = useState<string | null>(null)

  const playerWrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [captionsOn, setCaptionsOn] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(54)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const track = video.textTracks[0]
    if (track) track.mode = captionsOn ? 'showing' : 'hidden'
  }, [captionsOn])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
      setPlaying(true)
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  const playFromAbout = () => {
    document.getElementById('repair-process')?.scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => {
      videoRef.current?.play().catch(() => {})
      setPlaying(true)
    }, 450)
  }

  const handleTrackRepair = async (e: React.FormEvent) => {
    e.preventDefault()
    const clean = repairCodeInput.trim().toUpperCase()
    if (!clean) {
      setTrackError('Enter a Repair ID such as FIX-2026-0001.')
      setTracked(null)
      return
    }
    setTracking(true)
    setTrackError(null)
    try {
      const data = await api.get<TrackedRepair>(`/public/track/${encodeURIComponent(clean)}`)
      setTracked(data)
    } catch (err) {
      setTracked(null)
      setTrackError(errorMessage(err))
    } finally {
      setTracking(false)
    }
  }

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (!emailInput.trim()) return
    setNewsletterNote(
      'Newsletter sign-ups are not connected to an email service yet — use Track Repair or Book a Repair above.',
    )
  }

  const primaryHref = user ? '/dashboard' : '/login'
  const primaryLabel = user ? 'Open Dashboard →' : 'Book a Repair →'

  return (
    <div className="relative min-h-screen overflow-x-hidden scroll-smooth bg-[#081426] text-[#F7FAFF]">
      <style>{`
        @keyframes fixit-snowfall {
          0% { transform: translateY(-8vh) rotate(0deg); opacity: 0; }
          15% { opacity: 0.45; }
          85% { opacity: 0.45; }
          100% { transform: translateY(105vh) rotate(160deg); opacity: 0; }
        }
        @keyframes fixit-santa-fly {
          0% { transform: translateX(-240px) translateY(8px); opacity: 0; }
          8% { opacity: 1; }
          50% { transform: translateX(48vw) translateY(-6px); opacity: 1; }
          92% { opacity: 1; }
          100% { transform: translateX(108vw) translateY(6px); opacity: 0; }
        }
        @keyframes fixit-twinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.9); }
          50% { opacity: 0.9; transform: scale(1.15); }
        }
        .fixit-santa-flight {
          animation: fixit-santa-fly 22s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .fixit-santa-flight, .fixit-snow-el, .fixit-star-el {
            animation: none !important;
          }
          .fixit-santa-flight {
            transform: translateX(52vw) !important;
            opacity: 1 !important;
          }
        }
      `}</style>

      {/* Continuous Winter Night Sky: Twinkling Stars + Snowfall */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="fixit-star-el absolute h-1 w-1 rounded-full bg-[#D8B66B]"
            style={{
              top: s.top,
              left: s.left,
              animation: `fixit-twinkle ${3 + (i % 3)}s ease-in-out ${s.delay} infinite`,
            }}
          />
        ))}
        {SNOWFLAKES.map((f, i) => (
          <Snowflake
            key={i}
            className={`fixit-snow-el absolute -top-6 text-[#F7FAFF]/40 ${f.size}`}
            style={{
              left: f.left,
              animation: `fixit-snowfall ${f.duration} linear ${f.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* TOP NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#081426]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <FixitChristmasLogo />

          <nav className="hidden items-center gap-5 text-xs font-semibold text-[#B9D8F5] md:flex">
            <a
              href="#home"
              className="rounded-full border border-[#D8B66B]/60 px-3.5 py-1 text-[#D8B66B]"
            >
              Home
            </a>
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#repair-process" className="hover:text-white">
              Repair Process
            </a>
            <a href="#about" className="hover:text-white">
              About
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#track-repair"
              className="hidden rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-[#F7FAFF] transition-colors hover:bg-white/10 sm:inline-flex"
            >
              Track Repair
            </a>
            <Link
              to={primaryHref}
              className="hidden rounded-full bg-[#D8B66B] px-4 py-2 text-xs font-bold text-[#081426] shadow-md shadow-[#D8B66B]/20 transition-colors hover:bg-[#e5c77e] sm:inline-flex"
            >
              {primaryLabel}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F7FAFF] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#081426] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2 text-sm font-semibold text-[#B9D8F5]">
              {[
                ['#home', 'Home'],
                ['#services', 'Services'],
                ['#repair-process', 'Repair Process'],
                ['#about', 'About'],
                ['#track-repair', 'Track Repair'],
                ['#contact', 'Contact'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white"
                >
                  {label}
                </a>
              ))}
              <Link
                to={primaryHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full bg-[#D8B66B] py-2.5 text-center text-xs font-bold text-[#081426]"
              >
                {primaryLabel}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* MAIN HERO – CINEMATIC CHRISTMAS SCENE */}
        <section
          id="home"
          className="relative min-h-[620px] overflow-hidden pb-20 pt-16 sm:min-h-[680px] sm:pt-24"
        >
          <img
            src="/christmas/hero-village.jpg"
            alt="FIXIT OPS snowy Christmas repair village"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#081426] via-[#081426]/75 to-[#081426]/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#081426] to-transparent"
          />

          <SantaSleighSky />

          <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#D8B66B]">
                <span>DISCOVER THE MAGIC OF CHRISTMAS</span>
              </div>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#F7FAFF] sm:text-6xl sm:leading-[1.05]">
                Christmas
                <br />
                Repairs Made
                <br />
                <span className="text-[#D8B66B]">Magical</span>
              </h1>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#B9D8F5] sm:text-base">
                Give your favourite devices a fresh start this Christmas. Professional mobile,
                laptop and electronics repair services from FIXIT OPS.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={primaryHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D8B66B] px-6 py-3 text-xs font-bold text-[#081426] shadow-lg shadow-[#D8B66B]/25 transition-transform hover:-translate-y-0.5 hover:bg-[#e5c77e]"
                >
                  {user ? 'Open Dashboard' : 'Book a Repair'} <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#repair-process"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-semibold text-[#F7FAFF] backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Watch Our Repair Process
                </a>
              </div>
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="absolute bottom-6 left-1/2 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-white/25 bg-[#081426]/70 text-[#F7FAFF] backdrop-blur-sm transition-transform hover:translate-y-0.5"
          >
            <ArrowDown className="h-4 w-4" />
          </a>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="relative py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D8B66B]">
                <Sparkles className="h-3.5 w-3.5" /> About FIXIT OPS
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F7FAFF] sm:text-4xl">
                A Season of Care, Quality and Reliability
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B9D8F5]">
                At FIXIT OPS, we believe every device deserves a second chance. Our repair services
                bring damaged smartphones, laptops and electronics back to life through careful
                diagnostics and professional repair work.
              </p>
              <Link
                to={primaryHref}
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#D8B66B]/45 bg-white/5 px-6 py-2.5 text-xs font-semibold text-[#F7FAFF] transition-colors hover:bg-[#D8B66B] hover:text-[#081426]"
              >
                Discover FIXIT OPS <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative lg:col-span-7">
              <div className="absolute -right-2 -top-3 z-20 rotate-3 rounded-xl border border-[#D8B66B]/40 bg-[#F7FAFF] px-3.5 py-1.5 text-xs font-extrabold text-[#B8323C] shadow-lg">
                Merry Christmas
              </div>

              <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#121E30] shadow-2xl">
                <img
                  src="/christmas/about-workshop.jpg"
                  alt="Technician repairing a smartphone in illuminated Christmas workshop"
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <button
                  type="button"
                  onClick={playFromAbout}
                  aria-label="Play repair process video"
                  className="absolute inset-0 flex items-center justify-center bg-[#081426]/25 transition-colors hover:bg-[#081426]/10"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F7FAFF]/90 text-[#081426] shadow-2xl transition-transform group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* REPAIR SERVICES – DESTINATION CARD STYLE */}
        <section id="services" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#D8B66B]">
                  Our Services
                </div>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F7FAFF] sm:text-4xl">
                  Explore Our Repair Services
                </h2>
              </div>
              <Link
                to={primaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-semibold text-[#F7FAFF] hover:bg-white/10"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.title}
                  to={primaryHref}
                  className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#121E30] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#D8B66B]/45"
                >
                  <div className="aspect-[16/11] w-full overflow-hidden">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081426] via-[#081426]/45 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D8B66B]">
                        {svc.tag}
                      </span>
                      <h3 className="mt-0.5 text-lg font-extrabold text-[#F7FAFF]">{svc.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#B9D8F5]">
                        {svc.description}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#F7FAFF] transition-colors group-hover:bg-[#D8B66B] group-hover:text-[#081426]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* OUR REPAIR EXPERIENCE (Santa Claus on the right) */}
        <section className="relative py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="text-xs font-bold uppercase tracking-widest text-[#D8B66B]">
                HOW WE WORK
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F7FAFF] sm:text-4xl">
                Your Device Deserves the Best Care
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B9D8F5]">
                From the moment your device reaches us to the final quality inspection, we focus on
                delivering a professional and reliable repair experience.
              </p>

              <ul className="mt-6 space-y-3">
                {EXPERIENCE_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-semibold text-[#F7FAFF]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D8B66B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={primaryHref}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D8B66B] px-6 py-3 text-xs font-bold text-[#081426] shadow-lg transition-colors hover:bg-[#e5c77e]"
              >
                Book a Repair <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl bg-[#081426]">
                <img
                  src="/christmas/santa-gifts.jpg"
                  alt="Santa Claus with FIXIT OPS gift box containing smartphone and laptop"
                  className="w-full rounded-3xl object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_28px_#081426]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* REPAIR PROCESS VIDEO */}
        <section id="repair-process" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-xs font-bold uppercase tracking-widest text-[#D8B66B]">
                Repair Process Film
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F7FAFF] sm:text-4xl">
                See the Magic Behind Every Repair
              </h2>
            </div>

            <div
              ref={playerWrapRef}
              className="mt-10 overflow-hidden rounded-3xl border border-[#D8B66B]/30 bg-[#060E1B] shadow-2xl"
            >
              <div className="relative aspect-video w-full">
                <video
                  ref={videoRef}
                  src="/media/fixit-ops-showcase.webm"
                  poster="/media/fixit-ops-poster.png"
                  preload="metadata"
                  playsInline
                  onClick={togglePlay}
                  onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime ?? 0)}
                  onLoadedMetadata={() => {
                    if (videoRef.current?.duration && Number.isFinite(videoRef.current.duration)) {
                      setDuration(videoRef.current.duration)
                    }
                  }}
                  onEnded={() => setPlaying(false)}
                  className="h-full w-full cursor-pointer object-cover"
                >
                  <track
                    kind="subtitles"
                    src="/media/fixit-ops-subtitles.vtt"
                    srcLang="en"
                    label="English"
                    default
                  />
                </video>

                {!playing && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play repair process video"
                    className="group absolute inset-0 flex items-center justify-center bg-[#081426]/35"
                  >
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D8B66B]/60 bg-[#081426]/85 text-[#D8B66B] shadow-2xl backdrop-blur-md transition-transform group-hover:scale-105">
                      <Play className="ml-1 h-8 w-8 fill-current" />
                    </span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 bg-[#081426]/95 px-4 py-3 text-xs">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? 'Pause' : 'Play'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <span className="font-mono text-[11px] text-[#B9D8F5]">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={duration || 54}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => {
                    const t = Number(e.target.value)
                    if (videoRef.current) videoRef.current.currentTime = t
                    setCurrentTime(t)
                  }}
                  aria-label="Seek video"
                  className="h-1.5 flex-1 cursor-pointer accent-[#D8B66B]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!videoRef.current) return
                    videoRef.current.muted = !videoRef.current.muted
                    setMuted(videoRef.current.muted)
                  }}
                  aria-label={muted ? 'Unmute' : 'Mute'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setCaptionsOn((c) => !c)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold ${
                    captionsOn ? 'bg-[#D8B66B] text-[#081426]' : 'bg-white/10 text-[#B9D8F5]'
                  }`}
                >
                  <Captions className="h-3.5 w-3.5" /> CC
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
                    else playerWrapRef.current?.requestFullscreen?.().catch(() => {})
                  }}
                  aria-label="Fullscreen"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* TRACK YOUR REPAIR */}
        <section id="track-repair" className="relative py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#D8B66B]/30 bg-[#121E30]/75 p-6 shadow-2xl backdrop-blur-md sm:p-10">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-[#D8B66B]">
                  Live Repair Lookup
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#F7FAFF] sm:text-3xl">
                  Your Repair, Every Step of the Way
                </h2>
              </div>

              <form
                onSubmit={handleTrackRepair}
                className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B9D8F5]" />
                  <input
                    type="text"
                    value={repairCodeInput}
                    onChange={(e) => setRepairCodeInput(e.target.value)}
                    placeholder="Enter Repair ID (e.g. FIX-2026-0001)"
                    className="w-full rounded-full border border-white/20 bg-[#081426]/80 py-3 pl-10 pr-4 text-xs text-[#F7FAFF] placeholder:text-[#A5B2C5] focus:border-[#D8B66B] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={tracking}
                  className="rounded-full bg-[#D8B66B] px-6 py-3 text-xs font-bold text-[#081426] transition-colors hover:bg-[#e5c77e] disabled:opacity-60"
                >
                  {tracking ? 'Checking…' : 'Track Repair'}
                </button>
              </form>

              {trackError && (
                <p className="mt-4 text-center text-xs font-medium text-rose-300">{trackError}</p>
              )}

              <div className="mt-8">
                {tracked && (
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#081426]/70 px-4 py-3 text-xs">
                    <span>
                      <strong className="text-[#D8B66B]">{tracked.code}</strong> ·{' '}
                      {tracked.deviceBrand} {tracked.deviceModel}
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-3 py-0.5 font-semibold text-emerald-300">
                      {tracked.statusLabel}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-6">
                  {TRACK_STEPS.map((st, idx) => {
                    const activeIdx = tracked ? stepIndexForStatus(tracked.status) : 2
                    const done = idx <= activeIdx
                    return (
                      <div
                        key={st.key}
                        className={`rounded-2xl border px-3 py-3 text-center text-xs transition-colors ${
                          done
                            ? 'border-[#D8B66B]/50 bg-[#103B30]/70 text-[#F7FAFF]'
                            : 'border-white/10 bg-[#081426]/50 text-[#A5B2C5]'
                        }`}
                      >
                        <div className="text-[10px] font-bold text-[#D8B66B]">0{idx + 1}</div>
                        <div className="mt-1 font-semibold">{st.label}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHRISTMAS CONTACT / NEWSLETTER SECTION */}
        <section id="contact" className="relative py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/15 bg-white/10 px-6 py-7 backdrop-blur-md lg:flex-row lg:px-10">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-[#081426]/70 text-[#D8B66B]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-[#F7FAFF]">
                    Stay Connected With FIXIT OPS
                  </h2>
                  <p className="mt-0.5 text-xs text-[#B9D8F5]">
                    Get updates, repair information and the latest news from our team.
                  </p>
                </div>
              </div>

              <form onSubmit={handleNewsletter} className="flex w-full max-w-md items-center gap-2">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Your Email Address"
                  className="flex-1 rounded-full border border-white/20 bg-[#081426]/75 px-4 py-2.5 text-xs text-[#F7FAFF] placeholder:text-[#A5B2C5] focus:border-[#D8B66B] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D8B66B] text-[#081426] hover:bg-[#e5c77e]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
            {newsletterNote && (
              <p className="mt-3 text-center text-xs text-[#D8B66B]">{newsletterNote}</p>
            )}
          </div>
        </section>
      </main>

      {/* COMPACT PREMIUM FOOTER */}
      <footer className="relative z-10 border-t border-white/10 bg-[#060E1B] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
          <FixitChristmasLogo />

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#B9D8F5]">
            <a href="#home" className="hover:text-white">
              Home
            </a>
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#about" className="hover:text-white">
              About
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#B9D8F5]">
            <a
              href="https://github.com/Kishaan1/Fixit-Ops-prototype"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 hover:bg-white/10 hover:text-white"
            >
              GitHub
            </a>
            <Link
              to={primaryHref}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 hover:bg-white/10 hover:text-white"
            >
              {user ? 'Dashboard' : 'Portal'}
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-7xl px-4 text-center text-[11px] text-[#A5B2C5]">
          © 2026 FIXIT OPS. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
