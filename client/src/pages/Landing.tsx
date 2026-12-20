import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Crown,
  Download,
  FileSpreadsheet,
  Gift,
  QrCode,
  ShieldCheck,
  Smartphone,
  Snowflake,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { useAuth } from '../lib/auth'
import { api } from '../lib/api'
import { Button, LoadingState } from '../components/ui'

interface ApkStatus {
  available: boolean
  sizeBytes?: number
  downloadUrl?: string
}

const DEMO_STAGES = [
  {
    key: 'intake',
    label: '1. Intake',
    badge: 'New Request',
    sheetTab: 'Customers + Devices',
    detail: 'Customer name, phone & device photo logged at counter',
    statusColor: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
  },
  {
    key: 'ai',
    label: '2. AI Check',
    badge: 'Diagnosis Ready',
    sheetTab: 'December 2026',
    detail: 'AI identifies device & suggests probable fault for bench check',
    statusColor: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
  },
  {
    key: 'parts',
    label: '3. Parts & Quote',
    badge: 'Approved',
    sheetTab: 'December 2026 - Parts',
    detail: 'Spare parts deducted automatically & customer quote confirmed',
    statusColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30',
  },
  {
    key: 'delivered',
    label: '4. Paid & QR',
    badge: 'Delivered',
    sheetTab: 'December 2026 - Payments',
    detail: 'Payment recorded & private QR service report published',
    statusColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
  },
] as const

const STATS = [
  { value: '14', label: 'Tracked repair statuses' },
  { value: '27', label: 'Live Google Sheet tabs' },
  { value: '2', label: 'Role portals (Owner & Tech)' },
  { value: 'Android 6.0+', label: 'Direct APK install' },
]

const SNOWFLAKES = [
  { left: '7%', delay: '0s', duration: '11s' },
  { left: '22%', delay: '2.5s', duration: '13s' },
  { left: '41%', delay: '1.2s', duration: '10s' },
  { left: '63%', delay: '3.8s', duration: '12s' },
  { left: '84%', delay: '1.8s', duration: '11.5s' },
]

function formatMb(bytes?: number) {
  if (!bytes) return ''
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function Landing() {
  const { user, loading } = useAuth()
  const [activeStage, setActiveStage] = useState(0)

  const apkStatus = useQuery({
    queryKey: ['apk-status'],
    queryFn: () => api.get<ApkStatus>('/apk/status'),
    retry: false,
  })

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingState label="Preparing FIXIT AI…" />
      </div>
    )
  }

  if (user) return <Navigate to="/dashboard" replace />

  const apkAvailable = Boolean(apkStatus.data?.available)
  const apkSize = formatMb(apkStatus.data?.sizeBytes)
  const currentStage = DEMO_STAGES[activeStage]

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060b16] text-slate-100">
      <style>{`
        @keyframes fixit-snow {
          0% { transform: translateY(-8vh) rotate(0deg); opacity: 0; }
          15% { opacity: 0.35; }
          85% { opacity: 0.35; }
          100% { transform: translateY(105vh) rotate(160deg); opacity: 0; }
        }
      `}</style>

      {/* Subtle ambient glow + holiday snowflakes */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(16,185,129,0.14),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(244,63,94,0.14),transparent_38%),radial-gradient(circle_at_50%_75%,rgba(99,102,241,0.12),transparent_45%)]"
      />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {SNOWFLAKES.map((flake, idx) => (
          <Snowflake
            key={idx}
            className="absolute -top-8 h-3.5 w-3.5 text-white/30"
            style={{
              left: flake.left,
              animation: `fixit-snow ${flake.duration} linear ${flake.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060b16]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 via-amber-500 to-emerald-500 text-white shadow-md">
              <Wrench className="h-4 w-4" />
            </div>
            <span className="text-base font-extrabold tracking-tight text-white">FIXIT AI</span>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-300 md:flex">
            <a href="#workflow" className="hover:text-white">
              How it works
            </a>
            <a href="#download" className="hover:text-white">
              Android App
            </a>
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <Link to="/login/owner" className="hover:text-white">
              Owner Portal
            </Link>
            <Link to="/login/technician" className="hover:text-white">
              Technician Portal
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button
                variant="outline"
                size="sm"
                className="border-white/15 bg-white/5 text-white hover:bg-white/10"
              >
                Login
              </Button>
            </Link>
            <a href="#download">
              <Button size="sm" className="bg-emerald-500 text-slate-950 hover:bg-emerald-400">
                Get App
              </Button>
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="mx-auto max-w-5xl px-4 pb-12 pt-12 text-center sm:px-6 sm:pt-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-gradient-to-r from-rose-500/20 via-amber-500/15 to-emerald-500/20 px-4 py-1.5 text-xs font-semibold text-amber-200">
            <Gift className="h-3.5 w-3.5 text-rose-300" />
            <span>Merry Christmas · FIXIT AI Holiday Edition</span>
            <Snowflake className="h-3.5 w-3.5 text-sky-200" />
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            Diagnose, repair, and sync — in one connected flow.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            FIXIT AI brings front-counter intake, Android field updates, AI-assisted diagnostics,
            and live Google Sheets together — from customer check-in to parts, payments, and QR
            service reports.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {apkAvailable ? (
              <a href="/download/FIXIT-AI.apk" download="FIXIT-AI.apk">
                <Button
                  size="lg"
                  className="bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
                >
                  <Download className="h-4 w-4" /> Download Android App{' '}
                  {apkSize ? `(${apkSize})` : ''}
                </Button>
              </a>
            ) : (
              <a href="#download">
                <Button
                  size="lg"
                  className="bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
                >
                  <Smartphone className="h-4 w-4" /> Android App &amp; QR
                </Button>
              </a>
            )}
            <Link to="/login">
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 bg-white/5 text-white hover:bg-white/10"
              >
                Open Web Portal <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Android 6.0+ · direct APK install (no Play Store required) · instant web access for
            Owner &amp; Technicians
          </p>
        </section>

        {/* Stats Strip */}
        <section className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:grid-cols-4 sm:p-5">
            {STATS.map((item) => (
              <div key={item.label} className="text-center">
                <div className="text-lg font-extrabold text-white sm:text-2xl">{item.value}</div>
                <div className="mt-0.5 text-xs text-slate-400">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive "How it works" Device & Sheet Flow Preview */}
        <section id="workflow" className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              How it works
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Live repair &amp; Google Sheets control
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Tap a stage below to preview how every entry flows from your phone straight into your
              spreadsheet.
            </p>
          </div>

          <div className="mt-8 grid items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-8 lg:grid-cols-2">
            {/* Stage selector */}
            <div className="space-y-2.5">
              {DEMO_STAGES.map((stage, idx) => (
                <button
                  key={stage.key}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all ${
                    activeStage === idx
                      ? 'border-emerald-400/50 bg-emerald-500/10 shadow-md'
                      : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">{stage.label}</span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${stage.statusColor}`}
                    >
                      {stage.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-300">{stage.detail}</p>
                </button>
              ))}
            </div>

            {/* Live Phone + Sheet Mockup */}
            <div className="rounded-3xl border border-white/15 bg-[#0b1324] p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    FIXIT AI · Live Ticket Preview
                  </span>
                </div>
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-mono text-slate-300">
                  FIX-2026-0042
                </span>
              </div>

              <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs text-slate-400">Customer</div>
                    <div className="text-sm font-bold text-white">Sharma · 8456242532</div>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${currentStage.statusColor}`}
                  >
                    {currentStage.badge}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-3 text-xs">
                  <div>
                    <div className="text-slate-400">Device</div>
                    <div className="font-semibold text-slate-100">Oppo F31 5G</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Google Sheet Tab</div>
                    <div className="font-semibold text-emerald-300">{currentStage.sheetTab}</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
                <span className="flex items-center gap-2">
                  <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
                  Synced automatically to Data Storage spreadsheet
                </span>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              </div>
            </div>
          </div>
        </section>

        {/* Direct Android Download + QR Section */}
        <section id="download" className="mx-auto max-w-5xl px-4 pb-14 sm:px-6">
          <div className="grid items-center gap-8 rounded-3xl border border-amber-300/20 bg-gradient-to-br from-rose-950/40 via-[#0e1729] to-emerald-950/40 p-6 shadow-2xl sm:p-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
                <Smartphone className="h-3.5 w-3.5" /> Direct Android App
              </span>
              <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                Scan once. Install FIXIT AI on any shop phone.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                No Play Store or GitHub sign-in needed. Point your Android camera at the QR code to
                download <code className="text-amber-200">FIXIT-AI.apk</code> directly from this
                server, or sign in right from Chrome.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {apkAvailable ? (
                  <a href="/download/FIXIT-AI.apk" download="FIXIT-AI.apk">
                    <Button
                      size="lg"
                      className="bg-rose-600 text-white hover:bg-rose-500"
                    >
                      <Download className="h-4 w-4" /> Download FIXIT-AI.apk{' '}
                      {apkSize ? `(${apkSize})` : ''}
                    </Button>
                  </a>
                ) : (
                  <div className="rounded-xl border border-amber-300/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                    APK build is finishing on GitHub Actions — use <strong>Login</strong> below to
                    start immediately.
                  </div>
                )}

                <Link to="/login/owner">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/20 bg-white/5 text-white hover:bg-white/10"
                  >
                    <Crown className="h-4 w-4 text-amber-300" /> Owner Login
                  </Button>
                </Link>
                <Link to="/login/technician">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/20 bg-white/5 text-white hover:bg-white/10"
                  >
                    <Wrench className="h-4 w-4 text-emerald-300" /> Tech Login
                  </Button>
                </Link>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white p-5 text-center shadow-lg">
              <img
                src="/api/apk/qr"
                alt="Scan to download FIXIT-AI.apk"
                className="h-44 w-44 rounded-xl bg-white"
              />
              <span className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <QrCode className="h-3.5 w-3.5 text-rose-600" /> Scan to download FIXIT-AI.apk
              </span>
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section id="features" className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <Sparkles className="h-5 w-5 text-amber-300" />
              <h3 className="mt-3 text-sm font-bold text-white">AI-assisted diagnostics</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Photo identification and fault suggestions with offline checklist fallback whenever
                needed.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <ClipboardCheck className="h-5 w-5 text-emerald-400" />
              <h3 className="mt-3 text-sm font-bold text-white">Google Sheets is your DB</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Every customer, device, part, payment, and monthly tab stays organized in your own
                spreadsheet.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <ShieldCheck className="h-5 w-5 text-indigo-400" />
              <h3 className="mt-3 text-sm font-bold text-white">Privacy-first QR reports</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Customers scan a private link to see repair status and bill — never internal costs
                or profit.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-slate-400">
        FIXIT AI · Happy Holidays ·{' '}
        <Link to="/login" className="text-slate-200 underline-offset-4 hover:underline">
          Staff Sign In
        </Link>{' '}
        ·{' '}
        <Link to="/forgot-password" className="text-slate-200 underline-offset-4 hover:underline">
          Password Recovery
        </Link>
      </footer>
    </div>
  )
}
