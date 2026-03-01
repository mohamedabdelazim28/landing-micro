'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import '../auth.css'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // Client-side validation
      if (!email || !username || !password || !confirmPassword) {
        throw new Error('All fields are required')
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('Please enter a valid email address')
      }

      if (username.length < 3) {
        throw new Error('Username must be at least 3 characters')
      }

      if (username.includes(' ') || !/^[a-zA-Z0-9_-]+$/.test(username)) {
        throw new Error('Username can only contain letters, numbers, hyphens, and underscores')
      }

      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters')
      }

      if (password !== confirmPassword) {
        throw new Error('Passwords do not match')
      }

      // Simulate registration delay
      await new Promise(resolve => setTimeout(resolve, 800))

      // Mock registration - store user data in sessionStorage
      const userData = {
        email,
        username,
        registrationTime: new Date().toISOString(),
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
              <h1 className="auth-title">Create Account</h1>
              <p className="auth-subtitle">
                Join Arena and compete with tech leaders worldwide
              </p>
            </div>
          </div>

          <form onSubmit={handleRegister} className="auth-form">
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
              <label htmlFor="username" className="form-label">
                Username
              </label>
              <input
                id="username"
                type="text"
                placeholder="Your username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
              />
              <p className="form-helper">
                At least 3 characters, no spaces or special characters
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
              {isLoading ? 'Creating account...' : 'Create Account'}
            </button>

            <div className="auth-divider">
              <hr className="auth-divider-line" />
              <span className="auth-divider-text">Already have an account?</span>
              <hr className="auth-divider-line" />
            </div>

            <Link href="/auth/login" className="auth-btn auth-btn-secondary">
              Login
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
