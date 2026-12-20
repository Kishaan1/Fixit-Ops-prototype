import { Navigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { LoadingState } from '../components/ui'
import ChristmasLanding from '../components/landing/ChristmasLanding'

export default function Landing() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#081426]">
        <LoadingState label="Preparing FIXIT OPS…" />
      </div>
    )
  }

  if (user) return <Navigate to="/dashboard" replace />

  return <ChristmasLanding />
}
