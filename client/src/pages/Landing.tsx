import { Link, Navigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  Download,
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

const SNOWFLAKES = [
  { left: '6%', delay: '0s', duration: '9s', size: 'h-3.5 w-3.5' },
  { left: '18%', delay: '2s', duration: '11s', size: 'h-4 w-4' },
  { left: '32%', delay: '1s', duration: '10s', size: 'h-3 w-3' },
  { left: '48%', delay: '3.5s', duration: '12s', size: 'h-4 w-4' },
  { left: '64%', delay: '0.8s', duration: '9.5s', size: 'h-3.5 w-3.5' },
  { left: '78%', delay: '2.7s', duration: '11.5s', size: 'h-3 w-3' },
  { left: '91%', delay: '1.5s', duration: '10.5s', size: 'h-4 w-4' },
]

function formatMb(bytes?: number) {
  if (!bytes) return ''
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function Landing() {
  const { user, loading } = useAuth()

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

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-950 via-[#0d1f1a] to-rose-950 text-white">
      {/* Subtle falling snowflakes */}
      <style>{`
        @keyframes fixit-snowfall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
          15% { opacity: 0.45; }
          85% { opacity: 0.45; }
          100% { transform: translateY(105vh) rotate(180deg); opacity: 0; }
        }
      `}</style>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {SNOWFLAKES.map((flake, i) => (
          <Snowflake
            key={i}
            className={`absolute -top-8 text-white/40 ${flake.size}`}
            style={{
              left: flake.left,
              animation: `fixit-snowfall ${flake.duration} linear ${flake.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Festive top ribbon */}
      <div className="relative z-10 border-b border-amber-300/20 bg-gradient-to-r from-rose-700/80 via-emerald-800/80 to-rose-700/80 px-4 py-2 text-center text-xs font-medium text-amber-100 backdrop-blur-sm">
        <span className="inline-flex items-center gap-1.5">
          <Gift className="h-3.5 w-3.5 text-amber-300" />
          Season&apos;s Greetings from FIXIT AI — Fast, transparent device care all holiday season
          <Snowflake className="h-3.5 w-3.5 text-sky-200" />
        </span>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-33px)] max-w-5xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
        {/* Brand Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-600 to-amber-500 text-white shadow-lg shadow-rose-950/50 ring-2 ring-amber-300/40">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                FIXIT AI
              </h1>
              <p className="text-xs text-emerald-200/85">
                Device Repair &amp; Diagnostics · Holiday Edition
              </p>
            </div>
          </div>

          <Link to="/login">
            <Button
              size="sm"
              className="bg-amber-400 text-slate-950 hover:bg-amber-300 focus:ring-amber-300"
            >
              Staff Sign In <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Main 2-column visiting cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Company Visiting & Portal Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-rose-600/30 px-3 py-1 text-xs font-semibold text-amber-200">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" /> Welcome to FIXIT AI
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Smart Device Repair, Powered by Live Sheets Sync
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/90">
                From smartphones and laptops to spare parts and customer QR reports — every repair
                step is tracked cleanly and saved straight to your Google Sheet.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-emerald-50/90">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Fast intake for customers, devices, complaints &amp; photos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <span>Dedicated Owner &amp; Technician portals with live updates</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Gift className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                  <span>Private QR service reports your customers can open anytime</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <Link to="/login" className="block">
                <Button
                  className="w-full justify-center bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                  size="lg"
                >
                  Continue to Login <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <Link to="/login/owner" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-center border-white/20 bg-white/5 text-white hover:bg-white/15"
                    size="sm"
                  >
                    <Crown className="h-3.5 w-3.5 text-amber-300" /> Owner Portal
                  </Button>
                </Link>
                <Link to="/login/technician" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-center border-white/20 bg-white/5 text-white hover:bg-white/15"
                    size="sm"
                  >
                    <Wrench className="h-3.5 w-3.5 text-emerald-300" /> Technician Portal
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Android APK Download Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-amber-300/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/30 bg-emerald-600/30 px-3 py-1 text-xs font-semibold text-emerald-200">
                <Smartphone className="h-3.5 w-3.5 text-emerald-300" /> Android App (APK)
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white">
                Get the FIXIT AI Android App
              </h2>
              <p className="mt-2 text-sm text-emerald-100/90">
                Scan the QR code with your phone camera or tap below to download{' '}
                <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs text-amber-200">
                  FIXIT-AI.apk
                </code>{' '}
                directly.
              </p>

              <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-amber-300/25 bg-white p-4 shadow-inner">
                <img
                  src="/api/apk/qr"
                  alt="Scan to download FIXIT-AI.apk"
                  className="h-44 w-44 rounded-xl bg-white p-1"
                />
                <span className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <QrCode className="h-3.5 w-3.5 text-rose-600" /> Scan on Android to download APK
                </span>
              </div>
            </div>

            <div className="mt-6">
              {apkAvailable ? (
                <a href="/download/FIXIT-AI.apk" download="FIXIT-AI.apk" className="block">
                  <Button
                    className="w-full justify-center bg-rose-600 text-white hover:bg-rose-500"
                    size="lg"
                  >
                    <Download className="h-4 w-4" /> Download FIXIT-AI.apk{' '}
                    {apkSize ? `(${apkSize})` : ''}
                  </Button>
                </a>
              ) : (
                <div className="rounded-xl border border-amber-300/30 bg-amber-500/15 px-4 py-3 text-center text-xs text-amber-100">
                  APK build is not bundled on this server yet — use <strong>Continue to Login</strong>{' '}
                  to open the web app right away.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
