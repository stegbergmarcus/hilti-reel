"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Lock, ArrowRight, AlertCircle } from "lucide-react"

export default function LoginPage() {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      if (res.ok) {
        router.push("/dashboard")
      } else {
        const data = await res.json()
        setError(data.error || "Fel lösenord")
      }
    } catch {
      setError("Något gick fel. Försök igen.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grain-animated min-h-screen bg-[oklch(0.06_0.008_264)] flex overflow-hidden">

      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col justify-between w-[55%] relative p-14 overflow-hidden">
        {/* Diagonal red slash */}
        <div
          className="absolute right-0 top-0 bottom-0 w-[3px] bg-[#e63946]"
          style={{ boxShadow: "0 0 40px rgba(230,57,70,0.6), 0 0 120px rgba(230,57,70,0.2)" }}
        />
        <div
          className="absolute -right-px top-0 bottom-0 w-[120px] pointer-events-none"
          style={{
            background: "linear-gradient(to left, transparent, rgba(230,57,70,0.04))"
          }}
        />

        {/* Diagonal stripe */}
        <div className="absolute inset-0 stripe-bg" />

        {/* Top logo */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="font-bebas text-[80px] leading-none tracking-widest text-white">
            HILTI<br />
            <span className="text-[#e63946]">REEL</span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-px w-12 bg-[#e63946]/60" />
            <span className="text-[#e63946]/80 text-xs tracking-[0.3em] uppercase font-medium">
              Västerås BJJ
            </span>
          </div>
        </motion.div>

        {/* Bottom tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="space-y-2"
        >
          <p className="text-white/20 text-sm tracking-widest uppercase">
            Träning · Teknik · Repetition
          </p>
          <p className="text-white/10 text-xs">
            Tillgång till träningsklipp för klubbens medlemmar
          </p>
        </motion.div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm"
        >

          {/* Mobile logo */}
          <div className="lg:hidden mb-10 text-center">
            <div className="font-bebas text-5xl tracking-widest text-white">
              HILTI <span className="text-[#e63946]">REEL</span>
            </div>
            <p className="text-white/40 text-xs tracking-widest uppercase mt-1">Västerås BJJ</p>
          </div>

          <div className="mb-8">
            <h1 className="text-white text-2xl font-semibold tracking-tight">Välkommen tillbaka</h1>
            <p className="text-white/40 text-sm mt-1">Ange klubblösenordet för att fortsätta</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/8 hover:border-white/15 focus:border-[#e63946]/60 text-white rounded-xl pl-11 pr-4 py-3.5 text-sm transition-all outline-none placeholder:text-white/20 focus:bg-white/6"
                placeholder="Klubblösenord"
                disabled={loading}
                autoFocus
              />
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-center gap-2 text-[#e63946] text-sm bg-[#e63946]/8 border border-[#e63946]/20 rounded-lg px-3 py-2.5"
                >
                  <AlertCircle size={14} className="flex-shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading || !password}
              className="group w-full relative overflow-hidden bg-[#e63946] hover:bg-[#d62f3c] disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
              style={{ boxShadow: password && !loading ? "0 4px 24px rgba(230,57,70,0.35)" : "none" }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Loggar in...
                </span>
              ) : (
                <>
                  Logga in
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
