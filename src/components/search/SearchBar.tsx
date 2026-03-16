"use client"

import { useState, useCallback } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"

interface SearchBarProps {
  placeholder?: string
  defaultValue?: string
}

export default function SearchBar({
  placeholder = "Sök teknik, t.ex. armbar...",
  defaultValue = "",
}: SearchBarProps) {
  const [value, setValue] = useState(defaultValue)
  const router = useRouter()
  const searchParams = useSearchParams()

  // Manual debounce with useCallback
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null)

  const handleChange = useCallback(
    (newValue: string) => {
      setValue(newValue)

      if (timer) clearTimeout(timer)

      const newTimer = setTimeout(() => {
        const params = new URLSearchParams(searchParams.toString())
        if (newValue) {
          params.set("q", newValue)
        } else {
          params.delete("q")
        }
        router.push(`/dashboard/search?${params.toString()}`)
      }, 300)

      setTimer(newTimer)
    },
    [router, searchParams, timer]
  )

  return (
    <div className="relative">
      <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#12121a] border border-white/10 text-white rounded-xl pl-11 pr-10 py-3 focus:outline-none focus:border-[#e63946]/50 transition-colors placeholder:text-gray-600"
      />
      {value && (
        <button
          onClick={() => handleChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}
