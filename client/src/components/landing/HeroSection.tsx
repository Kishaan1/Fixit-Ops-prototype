import { AlertTriangle, ArrowRight, CheckCircle2, QrCode, Wrench } from 'lucide-react'

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] pb-16 pt-12 dark:border-slate-800/80 dark:bg-[#080D18] sm:pb-24 sm:pt-16"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-96 bg-[radial-gradient(ellipse_at_top,rgba(71,120,255,0.16),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(71,120,255,0.22),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#315EDE]/25 bg-[#315EDE]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#315EDE] dark:border-[#4778FF]/30 dark:bg-[#4778FF]/15 dark:text-[#26C6DA]">
            SMART REPAIR MANAGEMENT PLATFORM
          </span>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#111827] dark:text-[#F8FAFC] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Your Entire Repair Shop.{' '}
            <span className="bg-gradient-to-r from-[#315EDE] via-[#4778FF] to-[#26C6DA] bg-clip-text text-transparent">
              One Intelligent Workspace.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5] sm:text-base">
            From customer intake to final delivery, FIXIT OPS helps repair shops manage jobs,
            technicians, spare parts, payments and customer updates — all in one organized platform.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#ecosystem"
              className="inline-flex items-center gap-2 rounded-xl bg-[#315EDE] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#315EDE]/25 transition-all hover:-translate-y-0.5 hover:bg-[#274ec4] dark:bg-[#4778FF] dark:hover:bg-[#3868ee]"
            >
              Explore FIXIT OPS <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#111827] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#121E30] dark:text-[#F8FAFC] dark:hover:bg-slate-800"
            >
              See How It Works
            </a>
          </div>

          <p className="mt-3 text-xs font-medium text-[#64748B] dark:text-[#A5B2C5]">
            Built for repair shop owners and technicians · Every Repair. Every Detail. Under Control.
          </p>
        </div>

        {/* Product Showcase Composition */}
        <div className="relative mx-auto mt-12 max-w-6xl">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            {/* Large Owner Dashboard Browser Mockup */}
            <div className="relative rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-[#121E30] dark:shadow-black/50 lg:col-span-9">
              <div className="flex items-center gap-2 border-b border-slate-200 px-3 py-2 dark:border-slate-800">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-[#64748B] dark:bg-[#0D1524] dark:text-[#A5B2C5]">
                  FIXIT OPS · Owner Dashboard
                </span>
              </div>
              <img
                src="/screenshots/dashboard-owner.png"
                alt="FIXIT OPS Owner Dashboard"
                className="w-full rounded-b-xl object-cover"
              />

              {/* Floating Repair-Status Indicator */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs dark:border-slate-700 dark:bg-[#0D1524] sm:absolute sm:-top-5 sm:right-6 sm:mt-0 sm:shadow-xl">
                <span className="inline-flex items-center gap-2 font-semibold text-[#111827] dark:text-[#F8FAFC]">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  FIX-2026-0042 · Quality Check → Ready for Pickup
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  LIVE STATUS
                </span>
              </div>

              {/* Floating Inventory Alert */}
              <div className="mt-2 flex items-center gap-2.5 rounded-xl border border-amber-300/60 bg-amber-50 px-3.5 py-2 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/80 dark:text-amber-200 sm:absolute sm:-bottom-4 sm:left-6 sm:mt-0 sm:shadow-xl">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                <span>
                  <strong>Low-stock alert:</strong> OLED Display Assembly · 2 left
                </span>
              </div>
            </div>

            {/* Right Column: Technician Mobile + Customer QR Report Preview */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
              {/* Technician Mobile Interface */}
              <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl dark:border-slate-800 dark:bg-[#121E30]">
                <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-[#64748B] dark:text-[#A5B2C5]">
                  <span className="inline-flex items-center gap-1.5">
                    <Wrench className="h-3 w-3 text-[#4778FF]" /> Technician Mobile
                  </span>
                  <span>Assigned</span>
                </div>
                <img
                  src="/screenshots/repairs-technician.png"
                  alt="FIXIT OPS Technician Mobile Interface"
                  className="h-44 w-full rounded-xl object-cover object-top"
                />
              </div>

              {/* Customer Repair Report Preview */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl dark:border-slate-800 dark:bg-[#121E30]">
                <div className="flex items-center justify-between text-xs font-bold text-[#111827] dark:text-[#F8FAFC]">
                  <span className="inline-flex items-center gap-1.5">
                    <QrCode className="h-4 w-4 text-[#26C6DA]" /> Customer QR Report
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                  Private tokenized link showing device diagnosis, parts used &amp; charges —
                  internal costs excluded.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
