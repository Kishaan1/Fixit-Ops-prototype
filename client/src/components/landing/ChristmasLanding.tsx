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
  { left: '5%', delay: '0s', duration: '12s', size: 'h-3 w-3' },
  { left: '14%', delay: '3s', duration: '14s', size: 'h-2.5 w-2.5' },
  { left: '26%', delay: '1.2s', duration: '11s', size: 'h-3.5 w-3.5' },
  { left: '38%', delay: '4.5s', duration: '15s', size: 'h-2.5 w-2.5' },
  { left: '52%', delay: '2s', duration: '12.5s', size: 'h-3 w-3' },
  { left: '64%', delay: '5s', duration: '13.5s', size: 'h-3.5 w-3.5' },
  { left: '76%', delay: '0.8s', duration: '11.5s', size: 'h-2.5 w-2.5' },
  { left: '88%', delay: '3.4s', duration: '14s', size: 'h-3 w-3' },
  { left: '95%', delay: '1.7s', duration: '12s', size: 'h-2.5 w-2.5' },
]

const STARS = [
  { top: '6%', left: '12%', delay: '0s' },
  { top: '11%', left: '28%', delay: '1.2s' },
  { top: '8%', left: '46%', delay: '2.1s' },
  { top: '14%', left: '62%', delay: '0.7s' },
  { top: '7%', left: '81%', delay: '1.8s' },
  { top: '24%', left: '18%', delay: '2.6s' },
  { top: '34%', left: '90%', delay: '0.4s' },
  { top: '52%', left: '8%', delay: '1.5s' },
  { top: '68%', left: '92%', delay: '2.3s' },
  { top: '82%', left: '15%', delay: '0.9s' },
]

function FixitChristmasLogo() {
  return (
    <a href="#home" className="inline-flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#D8B66B] to-[#B8323C] text-[#081426] shadow-md">
        <Wrench className="h-4 w-4 text-white" />
        {/* Tiny Santa Hat */}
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
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-14 z-10 h-28 overflow-hidden sm:top-16"
    >
      <div className="fixit-santa-flight flex items-center gap-2">
        {/* Golden Sparkle Trail */}
        <div className="flex items-center gap-1.5 opacity-85">
          <span className="h-1 w-1 rounded-full bg-[#D8B66B]/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D8B66B]/80" />
          <span className="h-1 w-8 rounded-full bg-gradient-to-r from-transparent via-[#D8B66B]/70 to-[#D8B66B]" />
        </div>
        {/* Sleigh & Reindeer Silhouette */}
        <svg viewBox="0 0 220 56" className="h-12 w-48 text-[#060C18] drop-shadow-[0_0_10px_rgba(216,182,107,0.45)] sm:h-14 sm:w-56">
          {/* Sleigh */}
          <path
            d="M12 40 Q28 48 56 42 L62 28 L44 28 L40 34 L20 34 Z"
            fill="currentColor"
            stroke="#D8B66B"
            strokeWidth="1.2"
          />
          <path d="M10 46 Q34 52 62 45" fill="none" stroke="#D8B66B" strokeWidth="1.8" strokeLinecap="round" />
          {/* Santa */}
          <circle cx="34" cy="23" r="6" fill="currentColor" />
          <path d="M29 19 L34 11 L40 19 Z" fill="#B8323C" />
          <circle cx="40" cy="18" r="1.8" fill="#F7FAFF" />
          {/* Reins */}
          <path d="M58 31 Q105 34 190 28" fill="none" stroke="#D8B66B" strokeWidth="0.9" strokeOpacity="0.8" />
          {/* Reindeer 1 & 2 */}
          {[95, 138, 180].map((rx, idx) => (
            <g key={rx} transform={`translate(${rx}, ${idx === 1 ? 16 : 19})`}>
              <ellipse cx="14" cy="14" rx="10" ry="5" fill="currentColor" />
              <path d="M21 12 L26 4 L29 6 L25 14 Z" fill="currentColor" />
              <path d="M26 4 L24 0 M26 4 L29 0" stroke="#D8B66B" strokeWidth="1.1" />
              <path d="M8 18 L5 26 M12 18 L14 26 M19 18 L22 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              {idx === 2 && <circle cx="29" cy="6" r="1.6" fill="#B8323C" />}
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
      'Newsletter sign-ups are not connected to an email service yet — please use Book a Repair or Track Repair above.',
    )
  }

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

      {/* 2. TOP NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#081426]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <FixitChristmasLogo />

          <nav className="hidden items-center gap-6 text-xs font-semibold text-[#B9D8F5] md:flex">
            <a href="#home" className="text-[#D8B66B] hover:text-white">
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
              to="/login"
              className="hidden rounded-full bg-[#D8B66B] px-4 py-2 text-xs font-bold text-[#081426] shadow-md shadow-[#D8B66B]/20 transition-colors hover:bg-[#e5c77e] sm:inline-flex"
            >
              Book a Repair →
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
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full bg-[#D8B66B] py-2.5 text-center text-xs font-bold text-[#081426]"
              >
                Book a Repair →
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* 3. MAIN HERO – CINEMATIC CHRISTMAS SCENE */}
        <section id="home" className="relative min-h-[620px] overflow-hidden pb-20 pt-16 sm:min-h-[680px] sm:pt-24">
          {/* Illustrated Snowy Christmas Village Background */}
          <img
            src="/christmas/hero-village.jpg"
            alt="FIXIT OPS snowy Christmas repair village"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#081426] via-[#081426]/80 to-[#081426]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#081426] to-transparent"
          />

          {/* Flying Santa Sleigh across the upper sky */}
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
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D8B66B] px-6 py-3 text-xs font-bold text-[#081426] shadow-lg shadow-[#D8B66B]/25 transition-transform hover:-translate-y-0.5 hover:bg-[#e5c77e]"
                >
                  Book a Repair <ArrowRight className="h-4 w-4" />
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

          {/* Downward Scroll Indicator */}
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="absolute bottom-6 left-1/2 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-white/25 bg-[#081426]/70 text-[#F7FAFF] backdrop-blur-sm transition-transform hover:translate-y-0.5"
          >
            <ArrowDown className="h-4 w-4" />
          </a>
        </section>

        {/* 4. ABOUT SECTION */}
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
                to="/login"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#D8B66B]/45 bg-white/5 px-6 py-2.5 text-xs font-semibold text-[#F7FAFF] transition-colors hover:bg-[#D8B66B] hover:text-[#081426]"
              >
                Discover FIXIT OPS <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative lg:col-span-7">
              {/* Merry Christmas Ribbon Badge */}
              <div className="absolute -right-2 -top-3 z-20 rounded-xl border border-[#D8B66B]/40 bg-[#F7FAFF] px-3.5 py-1.5 text-xs font-extrabold text-[#B8323C] shadow-lg">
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

        {/* 5. REPAIR SERVICES – DESTINATION CARD STYLE */}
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
                to="/login"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-semibold text-[#F7FAFF] hover:bg-white/10"
              >
                Book Now <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.title}
                  to="/login"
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

        {/* 6. OUR REPAIR EXPERIENCE (with Santa Claus on the right) */}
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
                to="/login"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D8B66B] px-6 py-3 text-xs font-bold text-[#081426] shadow-lg transition-colors hover:bg-[#e5c77e]"
              >
                Book a Repair <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-[#D8B66B]/20 bg-[#081426] shadow-2xl">
                <img
                  src="/christmas/santa-gifts.jpg"
                  alt="Santa Claus with FIXIT OPS gift box containing smartphone and laptop"
                  className="w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081426] via-transparent to-transparent opacity-60"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7. REPAIR PROCESS VIDEO */}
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

        {/* 8. TRACK YOUR REPAIR */}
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

              {/* Progress Timeline */}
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

        {/* 9. CHRISTMAS CONTACT / NEWSLETTER SECTION */}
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

      {/* 10. COMPACT PREMIUM FOOTER */}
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
              to="/login"
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 hover:bg-white/10 hover:text-white"
            >
              Portal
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
