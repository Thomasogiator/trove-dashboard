import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const EyeIcon = ({ open }: { open: boolean }) => {
  return open ? (
    <svg className='cursor-pointer' width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg className='cursor-pointer' width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ email?: string, password?: string }>({})
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const validate = (): boolean => {
    const next: { email?: string, password?: string } = {}
    if (!email.trim()) next.email = 'Enter your email address'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address'
    if (!password) next.password = 'Enter your password'
    else if (password.length < 6) next.password = 'Password must be at least 6 characters'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async(e: SubmitEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch {
      setErrors({ email: 'Something went wrong signing in. Try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-dark-blue flex-col justify-between p-12">
        <div
          className="absolute inset-0 opacity-90"
          style={{ background: 'radial-gradient(circle at 30% 20%, #0A5C4E 0%, #00323D 55%, #002028 100%)' }}
        />
        <div className="relative z-10">
          <span className="text-2xl font-extrabold text-white tracking-tight">Trove</span>
        </div>
        <div className="relative z-10 space-y-5">
          <p className="text-primary-light/90 text-sm font-medium tracking-wide uppercase">Your portfolio, clearly</p>
          <h1 className="text-white text-4xl font-bold leading-tight">
            Every holding,<br />every order,<br />in one calm view.
          </h1>
          <p className="text-white/60 text-sm leading-relaxed max-w-sm">
            Track net worth, allocation, and performance across your entire portfolio, updated the moment you sign in.
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-2 text-white/40 text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-success" />
          Bank-grade security · Trove Technologies Ltd
        </div>
      </div>

      <div
        className="flex-1 flex items-center justify-center p-4 lg:p-8"
        style={{ background: 'linear-gradient(135deg, #E0F5E1 0%, #F5F1EE 45%, #F2F6F6 100%)' }}
      >
        <div className="w-full max-w-md bg-card rounded-(--radius-card) p-8 shadow-(--shadow-lift) border border-line">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-xl">T</span>
          </div>

          <h2 className="text-center text-xl font-bold text-ink mb-1">Welcome back</h2>
          <p className="text-center text-sm text-muted mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1.5">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                }}
                placeholder="name@example.com"
                disabled={loading}
                className='w-full px-4 py-3 rounded-(--radius-inner) text-sm bg-fill border outline-none transition-colors text-ink placeholder:text-faint'
                style={{ borderColor: errors.email ? '#BF221C' : '#DBDFDF' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = errors.email ? '#BF221C' : '#059A83')}
                onBlur={(e) => (e.currentTarget.style.borderColor = errors.email ? '#BF221C' : '#DBDFDF')}
              />
              {errors.email && <p className="mt-1.5 text-xs text-loss">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-ink mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors((p) => ({ ...p, password: undefined }))
                  }}
                  placeholder="Enter your password"
                  disabled={loading}
                  className='w-full px-4 py-3 rounded-(--radius-inner) text-sm bg-fill border outline-none transition-colors text-ink placeholder:text-faint pr-11'
                  style={{ borderColor: errors.password ? '#BF221C' : '#DBDFDF' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = errors.password ? '#BF221C' : '#059A83')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = errors.password ? '#BF221C' : '#DBDFDF')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-faint hover:text-muted transition-colors cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-xs text-loss">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-(--radius-inner) text-sm font-semibold text-white bg-primary hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 disabled:opacity-80 cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </form>

          <button type="button" className="block mx-auto mt-4 text-sm font-semibold text-primary hover:text-primary-hover transition-colors cursor-pointer">
            Forgot password?
          </button>

          <div className="mt-6 pt-6 border-t border-line">
            <p className="text-center text-xs text-faint mb-3">Don't have an account?</p>
            <button
              type="button"
              className="w-full py-3 rounded-(--radius-inner) text-sm font-semibold text-ink border border-line hover:bg-fill transition-colors cursor-pointer"
            >
              Create a Trove account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage