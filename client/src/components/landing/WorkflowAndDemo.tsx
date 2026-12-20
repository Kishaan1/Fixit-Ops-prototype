import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  CheckCircle2,
  Crown,
  Database,
  Download,
  QrCode,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wrench,
} from 'lucide-react'
import { api } from '../../lib/api'
import { HOW_IT_WORKS_STEPS } from './data'

interface ApkStatus {
  available: boolean
  sizeBytes?: number
}

const DEMO_TABS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    img: '/screenshots/dashboard-owner.png',
    caption: 'Sample demonstration view · Live shop KPIs, open repairs & monthly revenue',
  },
  {
    id: 'repairs',
    label: 'Repairs',
    img: '/screenshots/repairs-list.png',
    caption: 'Sample demonstration view · Filterable 14-status repair board',
  },
  {
    id: 'ai',
    label: 'AI Diagnostics',
    img: '/screenshots/ai-diagnostics.png',
    caption: 'Sample demonstration view · Photo identification & checklist fallback',
  },
  {
    id: 'inventory',
    label: 'Inventory',
    img: '/screenshots/inventory.png',
    caption: 'Sample demonstration view · Spare parts stock, SKU pricing & alerts',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    img: '/screenshots/analytics.png',
    caption: 'Sample demonstration view · Revenue, parts cost, expenses & net profit',
  },
  {
    id: 'report',
    label: 'Customer Report',
    img: '/screenshots/public-report.png',
    caption: 'Sample demonstration view · Public QR report excluding internal costs',
  },
] as const

export default function WorkflowAndDemo() {
  const [activeStep, setActiveStep] = useState(0)
  const [activeDemoTab, setActiveDemoTab] = useState<(typeof DEMO_TABS)[number]['id']>('dashboard')

  const apkStatus = useQuery({
    queryKey: ['apk-status'],
    queryFn: () => api.get<ApkStatus>('/apk/status'),
    retry: false,
  })

  const currentDemo = DEMO_TABS.find((t) => t.id === activeDemoTab) ?? DEMO_TABS[0]
  const apkAvailable = Boolean(apkStatus.data?.available)
  const apkSizeMb = apkStatus.data?.sizeBytes
    ? `${(apkStatus.data.sizeBytes / (1024 * 1024)).toFixed(1)} MB`
    : ''

  return (
    <>
      {/* 9. HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#080D18] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#26C6DA]">
              How It Works
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
              From customer arrival to successful delivery.
            </h2>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                  activeStep === idx
                    ? 'border-[#315EDE] bg-white shadow-lg dark:border-[#4778FF] dark:bg-[#121E30]'
                    : 'border-slate-200 bg-white/70 hover:bg-white dark:border-slate-800 dark:bg-[#0D1524] dark:hover:bg-[#121E30]'
                }`}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#315EDE] dark:text-[#26C6DA]">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-[#111827] dark:text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5 dark:border-slate-700/80 dark:bg-[#080D18]">
                  <div className="text-[10px] font-bold text-[#315EDE] dark:text-[#4778FF]">
                    {item.previewTitle}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#64748B] dark:text-[#A5B2C5]">
                    {item.previewDetail}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BUILT FOR REAL REPAIR SHOPS */}
      <section
        id="for-repair-shops"
        className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1524] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#4778FF]">
              Built For Real Repair Shops
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
              Designed around how repair shops actually work.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#121E30]">
              <Crown className="h-6 w-6 text-amber-500" />
              <h3 className="mt-4 text-lg font-bold text-[#111827] dark:text-[#F8FAFC]">
                Shop Owners
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                Get visibility into business performance, manage technicians and monitor every repair.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#121E30]">
              <Wrench className="h-6 w-6 text-[#4778FF]" />
              <h3 className="mt-4 text-lg font-bold text-[#111827] dark:text-[#F8FAFC]">
                Repair Technicians
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                Focus on assigned work, diagnostics, parts and repair progress.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#121E30]">
              <UserRound className="h-6 w-6 text-emerald-500" />
              <h3 className="mt-4 text-lg font-bold text-[#111827] dark:text-[#F8FAFC]">
                Customers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                Receive clear service information through secure repair reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. MOBILE EXPERIENCE & 12. DATA ORGANIZATION */}
      <section
        id="mobile-app"
        className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#080D18] sm:py-24"
      >
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#26C6DA]">
                <Smartphone className="h-3.5 w-3.5" /> Mobile Experience
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-3xl">
                Your repair operations, wherever you are.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                FIXIT OPS ships as an installable Android APK shell connecting directly to your
                deployed server for Login, Technician Dashboard, Assigned Repairs, Customer Intake,
                Device Photos, Diagnostics, Repair Details, Status Updates, and Profile.
              </p>

              {apkAvailable ? (
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="/download/FIXIT-AI.apk"
                    download="FIXIT-AI.apk"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#315EDE] px-5 py-3 text-xs font-semibold text-white shadow-md hover:bg-[#274ec4] dark:bg-[#4778FF]"
                  >
                    <Download className="h-4 w-4" /> Download Android APK{' '}
                    {apkSizeMb ? `(${apkSizeMb})` : ''}
                  </a>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-[#121E30]">
                    <img src="/api/apk/qr" alt="Scan to download APK" className="h-14 w-14 rounded" />
                    <span className="pr-2 text-[11px] font-medium text-[#64748B] dark:text-[#A5B2C5]">
                      <QrCode className="mb-0.5 h-3.5 w-3.5 text-[#315EDE]" />
                      Scan to install
                    </span>
                  </div>
                </div>
              ) : (
                <p className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-[#64748B] dark:border-slate-800 dark:bg-[#121E30] dark:text-[#A5B2C5]">
                  Android APK download appears here automatically when the release APK is bundled on
                  this server. Staff can also sign in directly from any mobile browser.
                </p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 lg:col-span-7">
              {[
                { src: '/screenshots/login-owner.png', label: 'Login' },
                { src: '/screenshots/new-repair-wizard.png', label: 'Intake & Photos' },
                { src: '/screenshots/profile.png', label: 'Profile & Status' },
              ].map((shot) => (
                <div
                  key={shot.label}
                  className="rounded-2xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-800 dark:bg-[#121E30]"
                >
                  <img
                    src={shot.src}
                    alt={shot.label}
                    className="h-44 w-full rounded-xl object-cover object-top"
                  />
                  <div className="mt-2 text-center text-[11px] font-semibold text-[#64748B] dark:text-[#A5B2C5]">
                    {shot.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 12. DATA AND BUSINESS ORGANIZATION */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-[#0D1524] sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#4778FF]">
                  <Database className="h-3.5 w-3.5" /> Data &amp; Business Organization
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC]">
                  Your business records, organized and accessible.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                  FIXIT OPS organizes your shop&apos;s live data inside a structured Google
                  Spreadsheet architecture — keeping master records and monthly operations clean,
                  searchable, and backed up.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                {[
                  'Centralized business records',
                  'Automatic monthly organization',
                  'Customer and repair records',
                  'Payment history & parts records',
                  'Business reporting & exports',
                  'Backup and recovery support',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs font-semibold text-[#111827] dark:border-slate-800 dark:bg-[#121E30] dark:text-[#F8FAFC]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. INTERACTIVE PRODUCT DEMONSTRATION */}
      <section className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1524] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#26C6DA]">
              Interactive Product Demo
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
              Explore FIXIT OPS screens
            </h2>
            <p className="mt-2 text-xs text-[#64748B] dark:text-[#A5B2C5]">
              All screens below use sample demonstration data and do not modify your live records.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {DEMO_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDemoTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  activeDemoTab === tab.id
                    ? 'bg-[#315EDE] text-white shadow-md dark:bg-[#4778FF]'
                    : 'border border-slate-200 bg-[#F8FAFC] text-[#64748B] hover:text-[#111827] dark:border-slate-800 dark:bg-[#121E30] dark:text-[#A5B2C5] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mx-auto mt-6 max-w-5xl rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-2xl dark:border-slate-800 dark:bg-[#121E30]">
            <div className="mb-2 flex items-center justify-between px-2 text-[11px] text-[#64748B] dark:text-[#A5B2C5]">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="h-3.5 w-3.5 text-[#315EDE] dark:text-[#26C6DA]" />
                {currentDemo.caption}
              </span>
              <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] font-bold dark:bg-slate-800">
                DEMO PREVIEW
              </span>
            </div>
            <img
              src={currentDemo.img}
              alt={currentDemo.label}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800"
            />
          </div>
        </div>
      </section>
    </>
  )
}
