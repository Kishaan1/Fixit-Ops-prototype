import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, Moon, Snowflake, Sun, X } from 'lucide-react'
import { useTheme } from '../../lib/theme'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'ai-diagnostics', label: 'AI Diagnostics' },
  { id: 'for-repair-shops', label: 'For Repair Shops' },
  { id: 'faq', label: 'FAQ' },
]

export function FixitOpsLogo({ className = '' }: { className?: string }) {
  return (
    <a href="#home" className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4778FF] to-[#26C6DA] text-white shadow-md shadow-[#4778FF]/25">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.1">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.5 1.5 0 0 0 2.1 2.1l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.1-2.1 2.2-2.2Z"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-base font-extrabold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          FIXIT <span className="text-[#315EDE] dark:text-[#4778FF]">OPS</span>
        </span>
        <span className="text-[10px] font-medium tracking-wider text-[#64748B] dark:text-[#A5B2C5]">
          REPAIR PLATFORM
        </span>
      </span>
    </a>
  )
}

export default function Navbar({
  activeSection,
  christmasMode,
  onToggleChristmas,
}: {
  activeSection: string
  christmasMode: boolean
  onToggleChristmas: () => void
}) {
  const { theme, toggle } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#080D18]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <FixitOpsLogo />

        {/* Center Desktop Links */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#315EDE]/10 text-[#315EDE] dark:bg-[#4778FF]/15 dark:text-[#4778FF]'
                    : 'text-[#64748B] hover:bg-slate-200/60 hover:text-[#111827] dark:text-[#A5B2C5] dark:hover:bg-slate-800/60 dark:hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleChristmas}
            aria-label={
              christmasMode
                ? 'Switch to Standard FIXIT OPS corporate theme'
                : 'Switch to Christmas Special Edition'
            }
            title={
              christmasMode ? 'Christmas Special Edition (Active)' : 'Standard Corporate Theme'
            }
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-semibold transition-colors ${
              christmasMode
                ? 'border-[#D8B66B]/60 bg-[#103B30] text-[#D8B66B] hover:bg-[#144b3d]'
                : 'border-slate-200 bg-white text-[#64748B] hover:bg-slate-100 dark:border-slate-800 dark:bg-[#121E30] dark:text-[#A5B2C5]'
            }`}
          >
            <Snowflake className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{christmasMode ? 'Holiday' : 'Standard'}</span>
          </button>

          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#111827] transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-[#121E30] dark:text-[#F8FAFC] dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            to="/login"
            className="hidden rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#121E30] dark:text-[#F8FAFC] dark:hover:bg-slate-800 sm:inline-flex"
          >
            Sign In
          </Link>

          <Link
            to="/login/owner"
            className="hidden rounded-lg bg-[#315EDE] px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-[#315EDE]/25 transition-all hover:bg-[#274ec4] dark:bg-[#4778FF] dark:hover:bg-[#3868ee] sm:inline-flex"
          >
            Get Started
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#111827] dark:border-slate-800 dark:bg-[#121E30] dark:text-[#F8FAFC] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-[#F8FAFC] px-4 py-4 dark:border-slate-800 dark:bg-[#0D1524] lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[#111827] hover:bg-slate-200/60 dark:text-[#F8FAFC] dark:hover:bg-slate-800/60"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-slate-200 bg-white py-2.5 text-center text-xs font-semibold text-[#111827] dark:border-slate-700 dark:bg-[#121E30] dark:text-[#F8FAFC]"
            >
              Sign In
            </Link>
            <Link
              to="/login/owner"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#315EDE] py-2.5 text-center text-xs font-semibold text-white dark:bg-[#4778FF]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
