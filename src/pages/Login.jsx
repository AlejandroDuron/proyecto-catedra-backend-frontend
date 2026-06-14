import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useLogin } from '../hooks/useAuth'
import { isAuthenticated } from '../api/auth'

function FleetControlLogo() {
  return (
    <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="16" fill="#1A1A1A"/>
      <path d="M16 2V16H30C30 8.26801 23.732 2 16 2Z" fill="#E8E8E8"/>
      <path d="M16 30V16H2C2 23.732 8.26801 30 16 30Z" fill="#E8E8E8"/>
      <line x1="16" y1="2" x2="16" y2="30" stroke="#1A1A1A" strokeWidth="1.5"/>
      <line x1="2" y1="16" x2="30" y2="16" stroke="#1A1A1A" strokeWidth="1.5"/>
    </svg>
  )
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const loginMutation = useLogin()

  if (isAuthenticated()) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      await loginMutation.mutateAsync({ email, password })
      navigate('/', { replace: true })
    } catch (err) {
      const msg = err.response?.data?.message
        || err.response?.data?.errors?.email?.[0]
        || 'Error al iniciar sesión. Verifica tus credenciales.'
      setError(msg)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-10 w-full max-w-[400px] shadow-card">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <FleetControlLogo />
          <span className="text-xl font-bold text-primary tracking-tight">FleetControl</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-primary mb-1.5">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@example.com"
              className="w-full rounded-nav border-border px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-primary mb-1.5">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full rounded-nav border-border px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
            />
          </div>

          {error && (
            <div className="text-sm text-red bg-red-bg rounded-nav px-4 py-3" id="login-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loginMutation.isPending}
            id="login-submit"
            className="w-full bg-primary text-on-primary rounded-nav py-3 font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loginMutation.isPending ? 'Ingresando...' : 'Iniciar sesión'}
          </button>
        </form>
      </div>
    </div>
  )
}
