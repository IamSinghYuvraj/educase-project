"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { setAuthCookie } from "@/lib/auth"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "yes",
  })
  const [error, setError] = useState("")
  const [nextPath, setNextPath] = useState("/account")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      const next = params.get("next")
      if (next) setNextPath(next)
    }
  }, [])

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCreateAccount = () => {
    setError("")
    if (!formData.fullName || !formData.email || !formData.password) {
      setError("Full name, email and password are required.")
      return
    }
    const userData = {
      email: formData.email,
      name: formData.fullName,
      phone: formData.phoneNumber,
      company: formData.companyName,
      isAgency: formData.isAgency,
      registrationTime: new Date().toISOString(),
    }
    setAuthCookie(userData)

    // Navigate to account page after registration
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
              Create your PopX account
            </h1>
          </div>

          <div className="space-y-4">
            {error && (
              <p className="text-sm" style={{ color: '#DD4A3D' }}>
                {error}
              </p>
            )}
            <div className="space-y-2">
              <Label
                htmlFor="fullName"
                className="text-[var(--brand-text)] text-sm font-medium"
                style={{ fontFamily: 'var(--font-rubik)' }}
              >
                Full Name*
              </Label>
              <Input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                className="w-full px-4 py-3 border rounded-[6px] focus:outline-none focus:ring-2 focus:ring-[var(--brand-purple)] focus:border-transparent"
                style={{ borderColor: 'var(--brand-border)', color: 'var(--brand-text)', background: '#FFFFFF' }}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="phoneNumber"
                className="text-[var(--brand-text)] text-sm font-medium"
                style={{ fontFamily: 'var(--font-rubik)' }}
              >
                Phone number*
              </Label>
              <Input
                id="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                className="w-full px-4 py-3 border rounded-[6px] focus:outline-none focus:ring-2 focus:ring-[var(--brand-purple)] focus:border-transparent"
                style={{ borderColor: 'var(--brand-border)', color: 'var(--brand-text)', background: '#FFFFFF' }}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-[var(--brand-text)] text-sm font-medium"
                style={{ fontFamily: 'var(--font-rubik)' }}
              >
                Email address*
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full px-4 py-3 border rounded-[6px] focus:outline-none focus:ring-2 focus:ring-[var(--brand-purple)] focus:border-transparent"
                style={{ borderColor: 'var(--brand-border)', color: 'var(--brand-text)', background: '#FFFFFF' }}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-[var(--brand-text)] text-sm font-medium"
                style={{ fontFamily: 'var(--font-rubik)' }}
              >
                Password *
              </Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="w-full px-4 py-3 border rounded-[6px] focus:outline-none focus:ring-2 focus:ring-[var(--brand-purple)] focus:border-transparent"
                style={{ borderColor: 'var(--brand-border)', color: 'var(--brand-text)', background: '#FFFFFF' }}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="companyName"
                className="text-[var(--brand-text)] text-sm font-medium"
                style={{ fontFamily: 'var(--font-rubik)' }}
              >
                Company name
              </Label>
              <Input
                id="companyName"
                type="text"
                value={formData.companyName}
                onChange={(e) => handleInputChange("companyName", e.target.value)}
                className="w-full px-4 py-3 border rounded-[6px] focus:outline-none focus:ring-2 focus:ring-[var(--brand-purple)] focus:border-transparent"
                style={{ borderColor: 'var(--brand-border)', color: 'var(--brand-text)', background: '#FFFFFF' }}
              />
            </div>

            <div className="space-y-3">
              <Label className="text-[var(--brand-text)] text-sm font-medium" style={{ fontFamily: 'var(--font-rubik)' }}>
                Are you an Agency?*
              </Label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="isAgency"
                    value="yes"
                    checked={formData.isAgency === "yes"}
                    onChange={(e) => handleInputChange("isAgency", e.target.value)}
                    className="w-3 h-3 accent-[var(--brand-purple)] border-gray-300"
                  />
                  <span className="text-[var(--brand-text)] text-sm" style={{ fontFamily: 'var(--font-rubik)' }}>Yes</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="isAgency"
                    value="no"
                    checked={formData.isAgency === "no"}
                    onChange={(e) => handleInputChange("isAgency", e.target.value)}
                    className="w-3 h-3 accent-[var(--brand-purple)] border-gray-300"
                  />
                  <span className="text-[var(--brand-text)] text-sm" style={{ fontFamily: 'var(--font-rubik)' }}>No</span>
                </label>
              </div>
            </div>

            <Button
              onClick={handleCreateAccount}
              className="bg-[var(--brand-purple)] hover:opacity-90 text-white font-medium h-[46px] w-[335px] rounded-[6px] mt-6"
              style={{ fontFamily: 'var(--font-rubik)', fontSize: '16px', lineHeight: '17px' }}
            >
              Create Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
