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

interface ApkStatus {
  available: boolean
  sizeBytes?: number
}

const REPAIR_JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Customer Intake',
    description: 'Register the customer, phone number, and device details in seconds.',
    previewTitle: 'Counter Intake (Demo)',
    previewLines: ['Customer: Sharma · 8456242532', 'Device: Oppo F31 5G', 'Status: New Request'],
  },
  {
    num: '02',
    title: 'AI-Assisted Inspection',
    description: 'Upload device photos for AI suggestions or use the offline checklist.',
    previewTitle: 'Diagnostic Suggestion (Demo)',
    previewLines: ['Complaint: Cracked OLED display', 'Suggestion: Display Assembly', 'Note: Bench check required'],
  },
  {
    num: '03',
    title: 'Technician Assignment',
    description: 'Assign the repair ticket and confirm the fault & quotation.',
    previewTitle: 'Bench Assignment (Demo)',
    previewLines: ['Assigned To: TECH01', 'Estimate: ₹4,200', 'Approval: Customer Confirmed'],
  },
  {
    num: '04',
    title: 'Repair and Inventory',
    description: 'Consume spare parts from stock, update progress, and record payments.',
    previewTitle: 'Stock & Payment (Demo)',
    previewLines: ['Part Used: OLED Module (-1 stock)', 'Status: Repair In Progress', 'Payment: ₹4,200 Recorded'],
  },
  {
    num: '05',
    title: 'Quality Check and Delivery',
    description: 'Complete quality checks, publish the QR service report, and deliver.',
    previewTitle: 'QR Service Report (Demo)',
    previewLines: ['Quality Check: Passed', 'QR Report: /r/token-demo', 'Status: Delivered'],
  },
] as const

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
  const journey = REPAIR_JOURNEY_STEPS[activeStep]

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
      {/* 9. HOW IT WORKS / EXPLORE THE REPAIR JOURNEY */}
      <section
        id="how-it-works"
        className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#080D18] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#26C6DA]">
              Interactive Walkthrough
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
              Explore the Repair Journey.
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-[#A5B2C5]">
              Click any step below to inspect the corresponding demonstration preview.
            </p>
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-5">
            {REPAIR_JOURNEY_STEPS.map((item, idx) => (
              <button
                key={item.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  activeStep === idx
                    ? 'border-[#315EDE] bg-white shadow-lg dark:border-[#4778FF] dark:bg-[#121E30]'
                    : 'border-slate-200 bg-white/70 hover:bg-white dark:border-slate-800 dark:bg-[#0D1524] dark:hover:bg-[#121E30]'
                }`}
              >
                <span className="text-xs font-extrabold text-[#315EDE] dark:text-[#26C6DA]">
                  {item.num}
                </span>
                <div className="mt-1 text-sm font-bold text-[#111827] dark:text-[#F8FAFC]">
                  {item.title}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 grid items-center gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#0D1524] md:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#315EDE] dark:text-[#4778FF]">
                Step {journey.num}
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-[#111827] dark:text-[#F8FAFC]">
                {journey.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                {journey.description}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-700 dark:bg-[#121E30]">
              <div className="flex items-center justify-between text-xs font-bold text-[#315EDE] dark:text-[#26C6DA]">
                <span>{journey.previewTitle}</span>
                <span>SAMPLE DATA</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs font-medium text-[#111827] dark:text-[#F8FAFC]">
                {journey.previewLines.map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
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
