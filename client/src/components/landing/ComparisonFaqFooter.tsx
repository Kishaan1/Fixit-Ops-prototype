import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown, Minus } from 'lucide-react'
import { COMPARISON_ROWS, FAQ_ITEMS } from './data'
import { FixitOpsLogo } from './Navbar'

export default function ComparisonFaqFooter() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      {/* 14. WHY FIXIT OPS? */}
      <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 dark:border-slate-800/80 dark:bg-[#080D18] sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#4778FF]">
              Why FIXIT OPS?
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
              More than repair tracking. A smarter way to run your shop.
            </h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-[#0D1524]">
            <div className="grid grid-cols-1 border-b border-slate-200 bg-slate-100/80 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#64748B] dark:border-slate-800 dark:bg-[#121E30] dark:text-[#A5B2C5] md:grid-cols-12">
              <div className="md:col-span-3">Area</div>
              <div className="hidden md:col-span-4 md:block">Manual Shop Management</div>
              <div className="hidden text-[#315EDE] dark:text-[#26C6DA] md:col-span-5 md:block">
                FIXIT OPS Workflow
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className="grid gap-3 px-5 py-4 text-xs md:grid-cols-12 md:items-center"
                >
                  <div className="font-bold text-[#111827] dark:text-[#F8FAFC] md:col-span-3">
                    {row.dimension}
                  </div>
                  <div className="flex items-start gap-2 text-[#64748B] dark:text-[#A5B2C5] md:col-span-4">
                    <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>{row.manual}</span>
                  </div>
                  <div className="flex items-start gap-2 font-medium text-[#111827] dark:text-[#F8FAFC] md:col-span-5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{row.fixit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 15. FAQ */}
      <section
        id="faq"
        className="border-b border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#0D1524] sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#315EDE] dark:text-[#26C6DA]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
              Everything you need to know
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-[#121E30]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#111827] dark:text-[#F8FAFC]"
                  >
                    <span>
                      {idx + 1}. {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200 dark:text-[#A5B2C5] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200 px-5 py-4 text-xs leading-relaxed text-[#64748B] dark:border-slate-800 dark:text-[#A5B2C5] sm:text-sm">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 16. FINAL CALL TO ACTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#080D18] via-[#0D1524] to-[#121E30] py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(71,120,255,0.28),transparent_50%),radial-gradient(circle_at_20%_80%,rgba(38,198,218,0.16),transparent_45%)]"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Bring clarity to every repair.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#A5B2C5] sm:text-base">
            Organize your customers, manage your technicians, track every repair and understand your
            business with FIXIT OPS.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/login/owner"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4778FF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4778FF]/30 transition-all hover:-translate-y-0.5 hover:bg-[#3868ee]"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* 17. FOOTER */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-12 dark:border-slate-800 dark:bg-[#080D18]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <FixitOpsLogo />
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#64748B] dark:text-[#A5B2C5]">
                Every Repair. Every Detail. Under Control. Smart repair management for modern
                service businesses.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-[#F8FAFC]">
                Product
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#64748B] dark:text-[#A5B2C5]">
                <li>
                  <a href="#features" className="hover:text-[#315EDE] dark:hover:text-[#4778FF]">
                    Repair Management
                  </a>
                </li>
                <li>
                  <a
                    href="#ai-diagnostics"
                    className="hover:text-[#315EDE] dark:hover:text-[#4778FF]"
                  >
                    AI Diagnostics
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#315EDE] dark:hover:text-[#4778FF]">
                    Inventory
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#315EDE] dark:hover:text-[#4778FF]">
                    Analytics
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#315EDE] dark:hover:text-[#4778FF]">
                    QR Reports
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-[#F8FAFC]">
                Platform
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#64748B] dark:text-[#A5B2C5]">
                <li>
                  <Link
                    to="/login/owner"
                    className="hover:text-[#315EDE] dark:hover:text-[#4778FF]"
                  >
                    Owner Portal
                  </Link>
                </li>
                <li>
                  <Link
                    to="/login/technician"
                    className="hover:text-[#315EDE] dark:hover:text-[#4778FF]"
                  >
                    Technician Portal
                  </Link>
                </li>
                <li>
                  <a href="#mobile-app" className="hover:text-[#315EDE] dark:hover:text-[#4778FF]">
                    Android App
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-[#F8FAFC]">
                Resources
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#64748B] dark:text-[#A5B2C5]">
                <li>
                  <a
                    href="#how-it-works"
                    className="hover:text-[#315EDE] dark:hover:text-[#4778FF]"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Kishaan1/Fixit-Ops-prototype/blob/main/USER_MANUAL.md"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#315EDE] dark:hover:text-[#4778FF]"
                  >
                    User Guide
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#315EDE] dark:hover:text-[#4778FF]">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-[#F8FAFC]">
                Company &amp; Legal
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#64748B] dark:text-[#A5B2C5]">
                <li>
                  <a href="#ecosystem" className="hover:text-[#315EDE] dark:hover:text-[#4778FF]">
                    About FIXIT OPS
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Kishaan1/Fixit-Ops-prototype"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#315EDE] dark:hover:text-[#4778FF]"
                  >
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#315EDE] dark:hover:text-[#4778FF]">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#315EDE] dark:hover:text-[#4778FF]">
                    Terms and Conditions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-[#64748B] dark:border-slate-800 dark:text-[#A5B2C5]">
            © {new Date().getFullYear()} FIXIT OPS · Smart repair management for modern service
            businesses.
          </div>
        </div>
      </footer>
    </>
  )
}
