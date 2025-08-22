"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useState, useRef, useEffect } from "react"
import { getAuthCookie, removeAuthCookie, isAuthenticated } from "@/lib/auth"
import defaultProfile from "@/app/512962a4-3dd4-4a91-b3a7-9a0aedb460c3.png"

export default function AccountPage() {
  const [profileImage, setProfileImage] = useState(defaultProfile?.src || "/placeholder-logo.png")
  const [userData, setUserData] = useState(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (!isAuthenticated()) {
      window.location.href = "/login"
      return
    }

    const authData = getAuthCookie()
    if (authData) {
      setUserData(authData)
    }
  }, [])

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setProfileImage(e.target?.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  const handleLogout = () => {
    removeAuthCookie()
    window.location.href = "/"
  }

  if (!userData) {
    return <div className="min-h-screen bg-[var(--brand-bg)]" />
  }

  return (
    <div className="h-full relative bg-[var(--brand-bg)]">
      {/* Header: 375x68, white with subtle shadow */}
      <div className="h-[68px] w-full bg-white shadow-[0_3px_6px_var(--brand-shadow)] flex items-center pl-[15px]">
        <h1
          className="text-[18px] leading-[21px] font-normal text-[var(--brand-text)] capitalize"
          style={{ fontFamily: 'var(--font-rubik)' }}
        >
          Account Settings
        </h1>
      </div>

      <div className="mx-auto max-w-sm px-5 pt-4 pb-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <Avatar className="w-12 h-12">
              <AvatarImage src={profileImage || "/placeholder.svg"} alt={userData?.name || "User"} />
              <AvatarFallback className="bg-gray-200 text-gray-600 text-sm font-medium">
                {userData?.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <button
              onClick={triggerFileInput}
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center bg-[var(--brand-purple)]"
              aria-label="Change avatar"
            >
              <svg viewBox="0 0 20 20" width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 6l1-1h4l1 1h2a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h2z" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round"/>
                <circle cx="10" cy="10" r="2.75" stroke="#ffffff" strokeWidth="1.5"/>
              </svg>
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </div>

          <div className="flex-1">
            <h2
              className="text-[15px] leading-[19px] font-medium text-[var(--brand-text)] capitalize"
              style={{ fontFamily: 'var(--font-rubik)' }}
            >
              {userData?.name || "User"}
            </h2>
            <p
              className="text-[14px] leading-[19px] font-normal text-[var(--brand-text)] capitalize"
              style={{ fontFamily: 'var(--font-rubik)' }}
            >
              {userData?.email || "user@example.com"}
            </p>
          </div>
        </div>

        {/* Description content */}
        <p
          className="mt-6 text-[14px] leading-[22px] font-normal text-[var(--brand-text)] capitalize"
          style={{ fontFamily: 'var(--font-rubik)' }}
        >
          Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        {/* In-content dashed line under the paragraph */}
        <div className="w-full border-t border-dashed border-[var(--brand-border)] mt-6" />
      </div>

      {/* Bottom dashed line ~ 776px from top of 812px frame (36px from bottom) */}
      <div className="absolute left-0 bottom-[36px] w-full border-t border-dashed border-[var(--brand-border)]" />
    </div>
  )
}
