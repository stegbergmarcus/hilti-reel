"use client"

import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { Search, LogOut, Film } from "lucide-react"

export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/login")
  }

  const isSearch = pathname?.startsWith("/dashboard/search")

  return (
    <header className="sticky top-0 z-50 bg-[oklch(0.06_0.008_264)]/96 backdrop-blur-xl border-b border-white/6">
      {/* Red accent line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e63946]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[58px] flex items-center justify-between gap-4">

        {/* Logo */}
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 shrink-0 group select-none"
        >
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center bg-[#e63946] group-hover:bg-[#d62f3c] transition-colors"
            style={{ boxShadow: "0 0 14px rgba(230,57,70,0.45)" }}
          >
            <Film size={14} className="text-white" />
          </div>
          <div className="leading-none">
            <span className="font-bebas text-[22px] tracking-widest text-white group-hover:text-white/90 transition-colors">
              HILTI{" "}
              <span className="text-[#e63946]">REEL</span>
            </span>
          </div>
        </Link>

        {/* Center — page indicator on mobile */}
        <div className="hidden sm:flex items-center gap-1 text-white/20 text-xs font-medium tracking-widest uppercase">
          <span>Västerås BJJ</span>
        </div>

        {/* Actions */}
        <nav className="flex items-center gap-1 shrink-0">
          <Link
            href="/dashboard/search"
            aria-label="Sök"
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
              isSearch
                ? "bg-[#e63946]/12 text-[#e63946]"
                : "text-white/35 hover:text-white hover:bg-white/6"
            }`}
          >
            <Search size={16} />
            <span className="hidden md:inline">Sök</span>
          </Link>

          <div className="w-px h-4 bg-white/8 mx-0.5" />

          <button
            onClick={handleLogout}
            aria-label="Logga ut"
            className="flex items-center gap-2 px-3 py-2 text-white/35 hover:text-white hover:bg-white/6 rounded-lg transition-all text-sm font-medium"
          >
            <LogOut size={16} />
            <span className="hidden md:inline">Logga ut</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
