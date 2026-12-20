import { useState } from 'react'
import {
  AlertTriangle,
  BarChart3,
  Check,
  Crown,
  Package,
  QrCode,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'
import {
  ECOSYSTEM_MODULES,
  OWNER_CAPABILITIES,
  PROBLEM_CARDS,
  REPAIR_LIFECYCLE,
  TECHNICIAN_CAPABILITIES,
} from './data'

function toneBadge(tone: string) {
  switch (tone) {
    case 'green':
      return 'border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
    case 'amber':
      return 'border-amber-500/30 bg-amber-500/15 text-amber-800 dark:text-amber-300'
    case 'red':
      return 'border-rose-500/30 bg-rose-500/15 text-rose-700 dark:text-rose-300'
    default:
      return 'border-[#315EDE]/30 bg-[#315EDE]/10 text-[#315EDE] dark:border-[#4778FF]/30 dark:bg-[#4778FF]/15 dark:text-[#26C6DA]'
  }
}

export default function ShowcaseSections() {
  const [selectedStatus, setSelectedStatus] = useState(8) // Repair In Progress

  return (
    <>
      {/* 6. PROBLEM STATEMENT */}
      <section className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1524] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#4778FF]">
              Why Repair Shops Switch
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
              Running a repair shop shouldn&apos;t feel like managing chaos.
            </h2>
            <p className="mt-3 text-sm text-[#64748B] dark:text-[#A5B2C5] sm:text-base">
              Manual registers, scattered spreadsheets and verbal handoffs slow down every bench
              and hide your true profit.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEM_CARDS.map((card, i) => (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-[#121E30]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#315EDE] dark:text-[#26C6DA]">
                      0{i + 1}
                    </span>
                    <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#64748B] dark:bg-slate-800 dark:text-[#A5B2C5]">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111827] dark:text-[#F8FAFC]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                    {card.description}
                  </p>
                </div>

                {/* Mini visual bar */}
                <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#315EDE] to-[#26C6DA]"
                    style={{ width: `${55 + i * 12}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTRODUCING FIXIT OPS (Ecosystem) */}
      <section
        id="ecosystem"
        className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#080D18] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#26C6DA]">
              Introducing FIXIT OPS
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
              One platform. Your complete repair workflow.
            </h2>
            <p className="mt-3 text-sm text-[#64748B] dark:text-[#A5B2C5] sm:text-base">
              FIXIT OPS connects the entire repair journey, from the moment a customer enters your
              shop to the moment their device is returned.
            </p>
          </div>

          {/* Connected Ecosystem Hub */}
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#0D1524] sm:p-10">
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-[#315EDE]/30 bg-gradient-to-r from-[#315EDE] to-[#26C6DA] px-6 py-3.5 text-white shadow-lg shadow-[#315EDE]/25">
                <Wrench className="h-5 w-5" />
                <div className="text-left">
                  <div className="text-sm font-extrabold tracking-tight">FIXIT OPS CORE</div>
                  <div className="text-[11px] text-white/85">
                    Unified Repair, Inventory &amp; Reporting Platform
                  </div>
                </div>
              </div>

              <div className="h-6 w-px bg-gradient-to-b from-[#4778FF] to-slate-300 dark:to-slate-700" />

              <div className="grid w-full gap-3 sm:grid-cols-3">
                {ECOSYSTEM_MODULES.map((mod, idx) => (
                  <div
                    key={mod}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-xs font-semibold text-[#111827] dark:border-slate-800 dark:bg-[#121E30] dark:text-[#F8FAFC]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#315EDE]/10 text-[11px] font-bold text-[#315EDE] dark:bg-[#4778FF]/20 dark:text-[#26C6DA]">
                      0{idx + 1}
                    </span>
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FEATURE SHOWCASE */}
      <section
        id="features"
        className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1524] sm:py-24"
      >
        <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
          {/* FEATURE 01 – Smart Repair Management */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#4778FF]">
                Feature 01 · Smart Repair Management
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-3xl">
                Every repair has a clear journey.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                Every job follows a validated 14-status repair lifecycle from New Request to
                Delivered, with automatic repair IDs and full audit history.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {REPAIR_LIFECYCLE.map((st, idx) => (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => setSelectedStatus(idx)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all ${
                      selectedStatus === idx
                        ? 'ring-2 ring-[#4778FF] ' + toneBadge(st.tone)
                        : toneBadge(st.tone) + ' opacity-80 hover:opacity-100'
                    }`}
                  >
                    {idx + 1}. {st.label}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#64748B] dark:text-[#A5B2C5]">
                Active stage preview:{' '}
                <strong className="text-[#111827] dark:text-[#F8FAFC]">
                  {REPAIR_LIFECYCLE[selectedStatus].label}
                </strong>
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-xl dark:border-slate-800 dark:bg-[#121E30] lg:col-span-7">
              <img
                src="/screenshots/repairs-list.png"
                alt="FIXIT OPS Repairs List and Status Board"
                className="w-full rounded-xl"
              />
            </div>
          </div>

          {/* FEATURE 02 – AI-Assisted Device Diagnostics */}
          <div id="ai-diagnostics" className="grid items-center gap-10 lg:grid-cols-12">
            <div className="order-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-xl dark:border-slate-800 dark:bg-[#121E30] lg:order-1 lg:col-span-7">
              <img
                src="/screenshots/ai-diagnostics.png"
                alt="FIXIT OPS AI-Assisted Diagnostics"
                className="w-full rounded-xl"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#26C6DA]">
                <Sparkles className="h-3.5 w-3.5" /> Feature 02 · AI-Assisted Diagnostics
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-3xl">
                Understand the device before starting the repair.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                Technicians upload device photos and record the reported complaint to receive
                device identification, suggested fault diagnosis, and confidence when available.
              </p>

              <ul className="mt-5 space-y-2 text-xs text-[#111827] dark:text-[#F8FAFC]">
                {[
                  'Device photo upload & visual identification',
                  'Reported complaint + suggested fault diagnosis',
                  'Confidence score & technician confirmation required',
                  'Manual diagnostic checklist fallback when AI is unconfigured',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#26C6DA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-amber-300/60 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/50 dark:text-amber-200">
                <strong>Important:</strong> AI output is a suggestion, not a guaranteed diagnosis.
                A technician must verify the fault before it affects quotations, parts or payments.
                Gemini features depend on API key configuration and availability.
              </div>
            </div>
          </div>

          {/* FEATURE 03 – Owner and Technician Portals */}
          <div>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#4778FF]">
                Feature 03 · Owner &amp; Technician Portals
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-3xl">
                One team. Clear responsibilities.
              </h2>
              <p className="mt-2 text-sm text-[#64748B] dark:text-[#A5B2C5]">
                Role-scoped portals keep shop finances private to the owner while giving
                technicians everything needed on the bench.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#121E30]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#111827] dark:text-[#F8FAFC]">
                    <Crown className="h-4 w-4 text-amber-500" /> OWNER PORTAL
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    Full Shop Control
                  </span>
                </div>
                <img
                  src="/screenshots/dashboard-owner.png"
                  alt="Owner Portal Screenshot"
                  className="mt-4 rounded-xl border border-slate-200 dark:border-slate-700"
                />
                <div className="mt-5 grid grid-cols-2 gap-2 text-xs text-[#64748B] dark:text-[#A5B2C5]">
                  {OWNER_CAPABILITIES.map((cap) => (
                    <div key={cap} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-[#315EDE] dark:text-[#4778FF]" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#121E30]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#111827] dark:text-[#F8FAFC]">
                    <Wrench className="h-4 w-4 text-[#4778FF]" /> TECHNICIAN PORTAL
                  </span>
                  <span className="rounded-full bg-[#4778FF]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#315EDE] dark:text-[#26C6DA]">
                    Bench Focused
                  </span>
                </div>
                <img
                  src="/screenshots/dashboard-technician.png"
                  alt="Technician Portal Screenshot"
                  className="mt-4 rounded-xl border border-slate-200 dark:border-slate-700"
                />
                <div className="mt-5 grid grid-cols-2 gap-2 text-xs text-[#64748B] dark:text-[#A5B2C5]">
                  {TECHNICIAN_CAPABILITIES.map((cap) => (
                    <div key={cap} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-[#26C6DA]" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FEATURE 04 – Inventory and Spare Parts */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#4778FF]">
                <Package className="h-3.5 w-3.5" /> Feature 04 · Inventory &amp; Spare Parts
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-3xl">
                Never lose track of your spare parts.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                Manage your spare parts catalogue with SKUs, supplier details, purchase and
                selling prices, available stock, low-stock alerts, inventory valuation, and
                automatic repair-based deductions.
              </p>

              <div className="mt-5 rounded-xl border border-rose-300/60 bg-rose-50 p-3.5 text-xs text-rose-900 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="h-4 w-4 text-rose-500" />
                  Low-Stock Alert Demo
                </div>
                <p className="mt-1">
                  SKU `DSP-A54-OLED` · Available: 2 units (threshold: 5) · Reorder from supplier.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-xl dark:border-slate-800 dark:bg-[#121E30] lg:col-span-7">
              <img
                src="/screenshots/inventory.png"
                alt="FIXIT OPS Spare Parts Inventory"
                className="w-full rounded-xl"
              />
            </div>
          </div>

          {/* FEATURE 05 – Payments and Profit Analytics */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="order-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-xl dark:border-slate-800 dark:bg-[#121E30] lg:order-1 lg:col-span-7">
              <img
                src="/screenshots/analytics.png"
                alt="FIXIT OPS Profit and Payment Analytics"
                className="w-full rounded-xl"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#26C6DA]">
                <BarChart3 className="h-3.5 w-3.5" /> Feature 05 · Payments &amp; Profit Analytics
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-3xl">
                Understand every rupee your business earns.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                Track repair revenue, parts costs, business expenses, technician incentives,
                payment history, monthly reports, and technician performance.
              </p>

              <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#121E30]">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#A5B2C5]">
                  <span>Net Profit Formula</span>
                  <span className="rounded bg-[#315EDE]/10 px-2 py-0.5 text-[#315EDE] dark:bg-[#4778FF]/15 dark:text-[#26C6DA]">
                    Demonstration Data
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs font-bold text-[#111827] dark:text-[#F8FAFC]">
                  Revenue − Parts Cost − Expenses − Technician Incentives
                </p>
              </div>
            </div>
          </div>

          {/* FEATURE 06 – QR Customer Service Reports */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#4778FF]">
                <QrCode className="h-3.5 w-3.5" /> Feature 06 · QR Customer Service Reports
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-3xl">
                Keep customers informed without sharing internal business data.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                Publish a private, tokenized QR service report showing shop details, customer &amp;
                device info, diagnosis, parts used, customer charges, payment summary, and feedback.
              </p>

              <ol className="mt-5 space-y-2 text-xs text-[#111827] dark:text-[#F8FAFC]">
                {[
                  'Repair reaches an eligible status.',
                  'Service report is published.',
                  'QR code is generated.',
                  'Customer scans the QR code.',
                  'Customer views the repair information on their phone.',
                ].map((step, i) => (
                  <li key={step} className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#315EDE] text-[10px] font-bold text-white dark:bg-[#4778FF]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-800 dark:text-emerald-200">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>
                  Internal purchase costs, profit calculations, and private internal notes are
                  never shown on the customer-facing report.
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-xl dark:border-slate-800 dark:bg-[#121E30] lg:col-span-6">
              <img
                src="/screenshots/public-report.png"
                alt="FIXIT OPS Public QR Service Report"
                className="w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
