import { Inter, Rubik } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["500"], // Medium
  display: "swap",
  variable: "--font-rubik",
})

export const metadata = {
  title: "PopX - Welcome to PopX",
  description: "PopX mobile application - Create account, login, and manage your profile",
  generator: "Next.js",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${rubik.variable}`}>
      <body className="antialiased font-sans bg-[var(--brand-bg)]">
        <div className="min-h-screen flex justify-center">
          <div className="w-[375px] h-[812px] overflow-y-auto bg-[var(--brand-bg)] border border-[var(--brand-border)] shadow-[0_8px_24px_var(--brand-shadow)]">
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}
