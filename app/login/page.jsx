"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { setAuthCookie } from "@/lib/auth"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [nextPath, setNextPath] = useState("/account")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      const next = params.get("next")
      if (next) setNextPath(next)
    }
  }, [])

  const handleLogin = () => {
    setError("")
    if (!email || !password) {
      setError("Email and password are required.")
      return
    }
    const userData = {
      email,
      name: "Marry Doe",
      loginTime: new Date().toISOString(),
    }
    setAuthCookie(userData)

    // Navigate to account page after login
    window.location.href = nextPath || "/account"
  }

  return (
    <div className="min-h-screen bg-[var(--brand-bg)]">
      <div className="mx-auto max-w-sm px-5 pt-10 pb-6">{/* px-5=20px, pt-10≈40px */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h1
              className="text-[28px] leading-[36px] font-medium text-[var(--brand-text)]"
              style={{ fontFamily: 'var(--font-rubik)' }}
            >
              Sign in to your PopX account
            </h1>
            <p
              className="text-[18px] leading-[26px] text-[var(--brand-text)] opacity-60"
              style={{ fontFamily: 'var(--font-rubik)' }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            </p>
          </div>

          <div className="space-y-4">
            {error && (
              <p className="text-sm" style={{ color: '#DD4A3D' }}>
                {error}
              </p>
            )}
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-normal text-[var(--brand-purple)]"
                style={{ fontFamily: 'var(--font-rubik)', lineHeight: '17px', fontSize: '13px' }}
              >
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-[335px] h-[40px] px-4 border rounded-[6px] focus:outline-none focus:ring-2 focus:ring-[var(--brand-purple)] focus:border-transparent placeholder:text-[#919191] text-[14px] leading-[17px]"
                style={{ borderColor: 'var(--brand-border)', background: '#FFFFFF', color: 'var(--brand-text)' }}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-normal text-[var(--brand-purple)]"
                style={{ fontFamily: 'var(--font-rubik)', lineHeight: '17px', fontSize: '13px' }}
              >
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-[335px] h-[40px] px-4 border rounded-[6px] focus:outline-none focus:ring-2 focus:ring-[var(--brand-purple)] focus:border-transparent placeholder:text-[#919191] text-[14px] leading-[17px]"
                style={{ borderColor: 'var(--brand-border)', background: '#FFFFFF', color: 'var(--brand-text)' }}
              />
            </div>

            <Button
              onClick={handleLogin}
              className="bg-[var(--brand-border)] text-white font-medium h-[46px] w-[335px] rounded-[6px] mt-6"
              style={{ fontFamily: 'var(--font-rubik)', fontSize: '16px', lineHeight: '17px' }}
            >
              Login
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
