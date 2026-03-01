'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function RegisterSuccessPage() {
  return (
    <div className="auth-success-container">
      <div className="auth-wrapper">
        <div className="auth-success-card">
          <div className="auth-success-icon">
            <CheckCircle className="iconSvg" />
          </div>

          <h1 className="auth-success-title">Account Created!</h1>
          <p className="auth-success-message">
            Welcome to Arena! Your account has been successfully created.
          </p>

          <div className="auth-form">
            <div className="auth-success">
              <p className="auth-success-text">
                Please check your email to verify your account. Once verified, you can log in and start competing.
              </p>
            </div>

            <Link href="/auth/login" className="auth-btn auth-btn-primary">
              Back to Login
            </Link>

            <Link href="/" className="auth-btn auth-btn-secondary">
              Return Home
            </Link>

            <div className="auth-footer" style={{ marginTop: '0.5rem' }}>
              <p className="auth-subtitle" style={{ fontSize: '0.75rem' }}>
                Didn't receive the email? Check your spam folder or contact support.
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


