'use client'

import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { useState } from 'react'
import '../auth.css'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      })
      if (error) throw error
      setSuccess(true)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="auth-container">
        <div className="auth-wrapper">
          <div className="auth-card">
            <div className="auth-header">
              <div className="auth-logo-container">
                <div className="auth-logo">A</div>
              </div>
              <div className="auth-title-section">
                <h1 className="auth-title">Check Your Email</h1>
                <p className="auth-subtitle">
                  We've sent a password reset link to your email address. Please check your inbox and click the link to reset your password.
                </p>
              </div>
            </div>

            <div className="auth-form">
              <div style={{
                borderRadius: '0.5rem',
                backgroundColor: '#1A2D5C',
                border: '1px solid #2D4A7F',
                padding: '1rem'
              }}>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#D6E6F3',
                  margin: 0
                }}>
                  {email}
                </p>
              </div>

              <Link href="/auth/login" className="auth-btn auth-btn-primary">
                Back to Login
              </Link>

              <div style={{
                textAlign: 'center'
              }}>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#7A8FA8',
                  margin: 0
                }}>
                  Didn't receive the email?{' '}
                  <button
                    onClick={() => {
                      setSuccess(false)
                      setEmail('')
                    }}
                    style={{
                      color: '#4A90E2',
                      backgroundColor: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.color = '#6BA3E5')}
                    onMouseOut={(e) => (e.currentTarget.style.color = '#4A90E2')}
                  >
                    Try again
                  </button>
                </p>
              </div>
            </div>
          </div>

          <div className="auth-footer">
            <p>© 2024 Arena. All rights reserved.</p>
          </div>
        </div>
      </div>
    )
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
              <h1 className="auth-title">Reset Password</h1>
              <p className="auth-subtitle">
                Enter your email address and we'll send you a link to reset your password.
              </p>
            </div>
          </div>

          <form onSubmit={handleForgotPassword} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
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
              {isLoading ? 'Sending...' : 'Send Reset Link'}
            </button>

            <div style={{
              textAlign: 'center'
            }}>
              <Link href="/auth/login" style={{
                fontSize: '0.875rem',
                color: '#4A90E2',
                textDecoration: 'none',
                transition: 'color 0.2s ease'
              }}>
                Back to Login
              </Link>
            </div>
          </form>
        </div>

        <div className="auth-footer">
          <p>© 2024 Arena. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
