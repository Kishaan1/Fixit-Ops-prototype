import { AlertTriangle, CheckCircle2, Play, QrCode, Snowflake, Sparkles, Wrench } from 'lucide-react'

function ChristmasTreeIllustration() {
  return (
    <svg
      viewBox="0 0 180 210"
      className="h-44 w-40 drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      {/* Star */}
      <polygon
        points="90,8 96,24 113,24 99,34 104,50 90,40 76,50 81,34 67,24 84,24"
        fill="#D8B66B"
      />
      {/* Tree tiers */}
      <polygon points="90,34 45,92 135,92" fill="#103B30" stroke="#D8B66B" strokeWidth="1.2" />
      <polygon points="90,68 32,134 148,134" fill="#13483A" stroke="#D8B66B" strokeWidth="1.2" />
      <polygon points="90,104 20,174 160,174" fill="#103B30" stroke="#D8B66B" strokeWidth="1.2" />
      {/* Trunk */}
      <rect x="78" y="174" width="24" height="22" rx="4" fill="#5C3A21" />
      {/* Ornaments */}
      <circle cx="75" cy="78" r="4.5" fill="#B8323C" />
      <circle cx="106" cy="84" r="4" fill="#D8B66B" />
      <circle cx="62" cy="122" r="5" fill="#D8B66B" />
      <circle cx="114" cy="118" r="4.5" fill="#B8323C" />
      <circle cx="52" cy="158" r="5" fill="#B8323C" />
      <circle cx="92" cy="152" r="4.5" fill="#B9D8F5" />
      <circle cx="128" cy="160" r="5" fill="#D8B66B" />
      {/* Gift boxes */}
      <rect x="28" y="176" width="28" height="22" rx="3" fill="#B8323C" />
      <rect x="40" y="176" width="4" height="22" fill="#D8B66B" />
      <rect x="122" y="178" width="26" height="20" rx="3" fill="#D8B66B" />
      <rect x="133" y="178" width="4" height="20" fill="#B8323C" />
    </svg>
  )
}

export default function HeroSection({ christmasMode }: { christmasMode: boolean }) {
  return (
    <section
      id="home"
      className={`relative overflow-hidden border-b pb-16 pt-10 sm:pb-24 sm:pt-14 ${
        christmasMode
          ? 'border-[#D8B66B]/20 bg-gradient-to-b from-[#081426] via-[#0B1B30] to-[#103B30] text-[#F7FAFF]'
          : 'border-slate-200/80 bg-[#F8FAFC] text-[#111827] dark:border-slate-800/80 dark:bg-[#080D18] dark:text-[#F8FAFC]'
      }`}
    >
      {/* Subtle falling snowflakes (Christmas mode only) */}
      {christmasMode && (
        <>
          <style>{`
            @keyframes fixit-hero-snow {
              0% { transform: translateY(-6vh) rotate(0deg); opacity: 0; }
              15% { opacity: 0.4; }
              85% { opacity: 0.4; }
              100% { transform: translateY(95vh) rotate(140deg); opacity: 0; }
            }
            @media (prefers-reduced-motion: reduce) {
              .fixit-snow-particle { animation: none !important; opacity: 0.2 !important; }
            }
          `}</style>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {['8%', '24%', '46%', '68%', '88%'].map((left, idx) => (
              <Snowflake
                key={left}
                className="fixit-snow-particle absolute -top-6 h-3.5 w-3.5 text-[#B9D8F5]/45"
                style={{
                  left,
                  animation: `fixit-hero-snow ${10 + idx * 1.5}s linear ${idx * 1.1}s infinite`,
                }}
              />
            ))}
          </div>
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Seasonal Banner */}
        {christmasMode && (
          <div className="mb-7 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B66B]/40 bg-[#103B30]/80 px-4 py-1.5 text-xs font-semibold text-[#D8B66B] shadow-md">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Season&apos;s Greetings from FIXIT OPS</span>
              <Snowflake className="h-3.5 w-3.5 text-[#B9D8F5]" />
            </div>
          </div>
        )}

        {/* Centered Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest ${
              christmasMode
                ? 'border-[#B9D8F5]/30 bg-[#121E30]/80 text-[#B9D8F5]'
                : 'border-[#315EDE]/25 bg-[#315EDE]/10 text-[#315EDE] dark:border-[#4778FF]/30 dark:bg-[#4778FF]/15 dark:text-[#26C6DA]'
            }`}
          >
            SMART REPAIR MANAGEMENT PLATFORM
          </span>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {christmasMode ? (
              <>
                Make Every Repair{' '}
                <span className="bg-gradient-to-r from-[#D8B66B] via-[#F7FAFF] to-[#B9D8F5] bg-clip-text text-transparent">
                  a Little More Magical.
                </span>
              </>
            ) : (
              <>
                Your Entire Repair Shop.{' '}
                <span className="bg-gradient-to-r from-[#315EDE] via-[#4778FF] to-[#26C6DA] bg-clip-text text-transparent">
                  One Intelligent Workspace.
                </span>
              </>
            )}
          </h1>

          <p
            className={`mx-auto mt-5 max-w-2xl text-sm leading-relaxed sm:text-base ${
              christmasMode ? 'text-[#B9D8F5]' : 'text-[#64748B] dark:text-[#A5B2C5]'
            }`}
          >
            {christmasMode
              ? 'This Christmas, bring more clarity, control and intelligence to your repair business with FIXIT OPS.'
              : 'From customer intake to final delivery, FIXIT OPS helps repair shops manage jobs, technicians, spare parts, payments and customer updates — all in one organized platform.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#ecosystem"
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-lg transition-all hover:-translate-y-0.5 ${
                christmasMode
                  ? 'bg-[#B8323C] text-[#F7FAFF] shadow-[#B8323C]/30 hover:bg-[#c93c46]'
                  : 'bg-[#315EDE] text-white shadow-[#315EDE]/25 hover:bg-[#274ec4] dark:bg-[#4778FF]'
              }`}
            >
              Explore FIXIT OPS
            </a>
            <a
              href="#product-video"
              className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-colors ${
                christmasMode
                  ? 'border-[#D8B66B]/45 bg-[#121E30]/80 text-[#F7FAFF] hover:bg-[#192942]'
                  : 'border-slate-300 bg-white text-[#111827] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#121E30] dark:text-[#F8FAFC]'
              }`}
            >
              <Play className="h-4 w-4 text-[#D8B66B]" /> Watch Product Experience
            </a>
          </div>
        </div>

        {/* Hero Visual Composition */}
        <div className="relative mx-auto mt-12 max-w-6xl">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            {/* Large Owner Dashboard Browser Mockup */}
            <div className="relative rounded-2xl border border-slate-200/30 bg-[#121E30] p-2 shadow-2xl shadow-black/40 lg:col-span-9">
              <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 rounded-md bg-[#081426] px-2.5 py-0.5 text-[11px] font-medium text-[#B9D8F5]">
                  FIXIT OPS · Owner Dashboard
                </span>
              </div>
              <img
                src="/screenshots/dashboard-owner.png"
                alt="FIXIT OPS Owner Dashboard"
                className="w-full rounded-b-xl object-cover"
              />

              {/* Floating Repair-Status Indicator */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#081426]/95 px-3.5 py-2 text-xs text-[#F7FAFF] sm:absolute sm:-top-5 sm:right-6 sm:mt-0 sm:shadow-xl">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  FIX-2026-0042 · Ready for Pickup
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  LIVE
                </span>
              </div>

              {/* Floating Inventory Alert */}
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-[#D8B66B]/40 bg-[#081426]/95 px-3.5 py-2 text-xs text-[#D8B66B] sm:absolute sm:-bottom-4 sm:left-6 sm:mt-0 sm:shadow-xl">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>Low-stock alert: OLED Display Assembly · 2 left</span>
              </div>
            </div>

            {/* Right Column: Christmas Tree + Technician Mobile + QR Report */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
              {christmasMode && (
                <div className="flex flex-col items-center rounded-2xl border border-[#D8B66B]/25 bg-[#081426]/80 p-4 text-center shadow-xl backdrop-blur-md">
                  <ChristmasTreeIllustration />
                  <span className="mt-2 text-[11px] font-semibold text-[#D8B66B]">
                    Holiday Edition · Under Control
                  </span>
                </div>
              )}

              <div className="rounded-2xl border border-white/15 bg-[#121E30] p-2.5 text-[#F7FAFF] shadow-xl">
                <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-[#B9D8F5]">
                  <span className="inline-flex items-center gap-1.5">
                    <Wrench className="h-3 w-3 text-[#4778FF]" /> Technician Mobile
                  </span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <img
                  src="/screenshots/repairs-technician.png"
                  alt="FIXIT OPS Technician Mobile"
                  className="h-36 w-full rounded-xl object-cover object-top"
                />
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#121E30] p-3 text-[#F7FAFF] shadow-xl">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <QrCode className="h-4 w-4 text-[#26C6DA]" /> QR Service Report
                  </span>
                  <span className="text-[10px] text-emerald-400">Private</span>
                </div>
                <p className="mt-1 text-[11px] text-[#B9D8F5]">
                  Customer-safe repair summary — internal costs excluded.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
