export function setAuthCookie(userData) {
  const expires = new Date()
  expires.setTime(expires.getTime() + 7 * 24 * 60 * 60 * 1000) // 7 days

  // Safely encode JSON for cookie storage
  const encoded = encodeURIComponent(JSON.stringify(userData))

  // Add recommended flags. Secure only over https to avoid losing cookie on localhost.
  const secure = typeof window !== "undefined" && window.location?.protocol === "https:" ? "; Secure" : ""
  document.cookie = `popx_auth=${encoded}; expires=${expires.toUTCString()}; path=/; SameSite=Lax${secure}`
}

export function getAuthCookie() {
  if (typeof document === "undefined") return null

  const cookies = document.cookie.split(";")
  const authCookie = cookies.find((cookie) => cookie.trim().startsWith("popx_auth="))

  if (authCookie) {
    try {
      const value = authCookie.split("=")[1]
      return JSON.parse(decodeURIComponent(value))
    } catch {
      return null
    }
  }
  return null
}

export function removeAuthCookie() {
  const secure = typeof window !== "undefined" && window.location?.protocol === "https:" ? "; Secure" : ""
  document.cookie = `popx_auth=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax${secure}`
}

export function isAuthenticated() {
  return getAuthCookie() !== null
}
