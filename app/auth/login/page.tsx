'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import '../auth.css'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // Client-side validation
      if (!email || !password) {
        throw new Error('Email and password are required')
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('Please enter a valid email address')
      }

      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters')
      }

      // Simulate authentication delay
      await new Promise(resolve => setTimeout(resolve, 800))

      // Mock authentication - store user data in sessionStorage
      const userData = {
        email,
        username: email.split('@')[0],
        loginTime: new Date().toISOString(),
      }
      sessionStorage.setItem('user', JSON.stringify(userData))

      // Dispatch event so navbar picks up auth state change immediately
      window.dispatchEvent(new Event('authChange'))

      // Redirect to landing page
      router.push('/')
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo-container">
              <Link href="/" className="auth-logo">
                A
              </Link>
            </div>
            <div className="auth-title-section">
              <h1 className="auth-title">Welcome Back</h1>
              <p className="auth-subtitle">
                Log in to your Arena account to continue
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="your@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <div className="form-label-with-link">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <Link href="/auth/forgot-password" className="form-link">
                  Forgot?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
              />
            </div>

            {error && (
              <div className="auth-error">
                <p className="auth-error-text">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="auth-btn auth-btn-primary"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>

            <div className="auth-divider">
              <hr className="auth-divider-line" />
              <span className="auth-divider-text">New to Arena?</span>
              <hr className="auth-divider-line" />
            </div>

            <Link href="/auth/register" className="auth-btn auth-btn-secondary">
              Create Account
            </Link>
          </form>
        </div>

        <div className="auth-footer">
          <p>© 2024 Arena. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
