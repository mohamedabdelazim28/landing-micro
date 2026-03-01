'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function RegisterSuccessPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#D6E6F3] p-4 md:p-6">
      <div className="w-full max-w-md">
        <Card className="border-[#0F52BA] bg-[#000092] shadow-2xl">
          <CardHeader className="space-y-4 text-center">
            <div className="flex justify-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 border border-green-500/50">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
            </div>
            <div className="space-y-2">
              <CardTitle className="text-2xl font-bold text-[#FFFFFF]">Account Created!</CardTitle>
              <p className="text-[#A6C5D7] text-sm">
                Welcome to Arena! Your account has been successfully created.
              </p>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg bg-[#0a0f2c] border border-[#0F52BA] p-4">
              <p className="text-sm text-[#A6C5D7]">
                Please check your email to verify your account. Once verified, you can log in and start competing.
              </p>
            </div>

            <div className="space-y-3">
              <Link href="/auth/login" className="block">
                <Button className="w-full bg-[#0F52BA] hover:bg-[#0F52BA]/80 text-[#FFFFFF] font-semibold">
                  Back to Login
                </Button>
              </Link>

              <Link href="/" className="block">
                <Button
                  variant="outline"
                  className="w-full border-[#0F52BA] text-[#A6C5D7] hover:bg-[#0a0f2c] hover:text-[#FFFFFF]"
                >
                  Return Home
                </Button>
              </Link>
            </div>

            <div className="text-center text-xs text-[#A6C5D7]">
              <p>{"Didn't receive the email? Check your spam folder or contact support."}</p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-4 text-center text-sm text-[#0a0f2c]">
          <p>© 2024 Arena. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
