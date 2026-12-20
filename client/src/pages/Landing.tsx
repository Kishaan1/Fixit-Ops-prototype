import { Link, Navigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  Download,
  QrCode,
  ShieldCheck,
  Smartphone,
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#070b14] dark:via-[#0b1220] dark:to-[#10192e]">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
        {/* Brand Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-600/25">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                FIXIT AI
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Repair shop workflow · Live Google Sheets sync
              </p>
            </div>
          </div>

          <Link to="/login">
            <Button size="sm">
              Sign In <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Main 2-column cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Web Portal Card */}
          <div className="surface flex flex-col justify-between p-6 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" /> Web & Mobile Browser
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Every entry goes straight to your Google Sheet
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Log repairs, customers, spare parts, quotes, payments, and QR service reports from
                any browser or phone.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>Shop Owner & Technician portals with role-based access</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                  <span>Real-time sync with your connected Google Spreadsheet</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <Link to="/login" className="block">
                <Button className="w-full justify-center" size="lg">
                  Continue to Login <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <Link to="/login/owner" className="block">
                  <Button variant="outline" className="w-full justify-center" size="sm">
                    <Crown className="h-3.5 w-3.5 text-amber-500" /> Owner Portal
                  </Button>
                </Link>
                <Link to="/login/technician" className="block">
                  <Button variant="outline" className="w-full justify-center" size="sm">
                    <Wrench className="h-3.5 w-3.5 text-indigo-500" /> Technician Portal
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Android APK Download Card */}
          <div className="surface flex flex-col justify-between p-6 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                <Smartphone className="h-3.5 w-3.5" /> Android App (APK)
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Download FIXIT AI for Android
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Scan the QR code with your phone camera or tap the button below to download{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                  FIXIT-AI.apk
                </code>{' '}
                directly.
              </p>

              <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <img
                  src="/api/apk/qr"
                  alt="Scan to download FIXIT-AI.apk"
                  className="h-44 w-44 rounded-xl bg-white p-1"
                />
                <span className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <QrCode className="h-3.5 w-3.5" /> Scan on Android to download APK
                </span>
              </div>
            </div>

            <div className="mt-6">
              {apkAvailable ? (
                <a href="/download/FIXIT-AI.apk" download="FIXIT-AI.apk" className="block">
                  <Button variant="outline" className="w-full justify-center" size="lg">
                    <Download className="h-4 w-4" /> Download FIXIT-AI.apk{' '}
                    {apkSize ? `(${apkSize})` : ''}
                  </Button>
                </a>
              ) : (
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
                  APK build is not bundled on this server yet — use <strong>Continue to Login</strong>{' '}
                  above in the meantime.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
