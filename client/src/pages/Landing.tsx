import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { LoadingState } from '../components/ui'
import Navbar from '../components/landing/Navbar'
import HeroSection from '../components/landing/HeroSection'
import ProductVideoPlayer from '../components/landing/ProductVideoPlayer'
import ShowcaseSections from '../components/landing/ShowcaseSections'
import WorkflowAndDemo from '../components/landing/WorkflowAndDemo'
import ComparisonFaqFooter from '../components/landing/ComparisonFaqFooter'

const SECTION_IDS = ['home', 'product-video', 'features', 'ai-diagnostics', 'how-it-works', 'for-repair-shops', 'faq']

function initialChristmasMode(): boolean {
  try {
    const saved = localStorage.getItem('fixit-christmas-theme')
    if (saved === 'false') return false
  } catch {
    /* ignore */
  }
  return true
}

export default function Landing() {
  const { user, loading } = useAuth()
  const [activeSection, setActiveSection] = useState('home')
  const [christmasMode, setChristmasMode] = useState<boolean>(initialChristmasMode)

  const toggleChristmas = () => {
    setChristmasMode((prev) => {
      const next = !prev
      try {
        localStorage.setItem('fixit-christmas-theme', String(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingState label="Preparing FIXIT OPS…" />
      </div>
    )
  }

  if (user) return <Navigate to="/dashboard" replace />

  return (
    <div className="min-h-screen scroll-smooth bg-[#F8FAFC] text-[#111827] dark:bg-[#080D18] dark:text-[#F8FAFC]">
      <Navbar
        activeSection={activeSection}
        christmasMode={christmasMode}
        onToggleChristmas={toggleChristmas}
      />
      <main>
        <HeroSection christmasMode={christmasMode} />
        <ProductVideoPlayer />
        <ShowcaseSections />
        <WorkflowAndDemo />
        <ComparisonFaqFooter />
      </main>
    </div>
  )
}
