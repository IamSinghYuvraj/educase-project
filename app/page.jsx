import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="h-full flex items-end bg-gray-50">
      <div className="w-full px-5 pb-6">{/* px-5 = 20px left/right padding */}
        <div className="space-y-2">
          <h1
            className="font-medium text-[28px] leading-[17px] text-[var(--brand-text)]"
            style={{ fontFamily: 'var(--font-rubik)' }}
          >
            Welcome to PopX
          </h1>
          <p
            className="font-medium text-[18px] text-[var(--brand-text)] opacity-70"
            style={{ fontFamily: 'var(--font-rubik)' }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>

        <div className="space-y-3 pt-4">
          <Link href="/register" className="block">
            <Button
              className="bg-[var(--brand-purple)] hover:opacity-90 text-[var(--brand-text)] font-medium h-[46px] w-[335px] rounded-[6px] focus:ring-2 focus:ring-[var(--brand-accent-pink)]"
              style={{ fontFamily: 'var(--font-rubik)', lineHeight: '17px', fontSize: '16px' }}
            >
              Create Account
            </Button>
          </Link>

          <Link href="/login" className="block">
            <Button
              variant="secondary"
              className="bg-[var(--brand-purple-tint)] hover:opacity-90 text-[var(--brand-text)] font-medium h-[46px] w-[335px] rounded-[6px] focus:ring-2 focus:ring-[var(--brand-accent-pink)]"
              style={{ fontFamily: 'var(--font-rubik)', lineHeight: '17px', fontSize: '16px' }}
            >
              Already Registered? Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
