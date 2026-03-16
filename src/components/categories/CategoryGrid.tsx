"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"
import { CATEGORIES } from "@/lib/categories"

interface CategoryGridProps {
  videoCounts?: Record<string, number>
}

export default function CategoryGrid({ videoCounts = {} }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
      {CATEGORIES.map((cat, index) => {
        const count = videoCounts[cat.slug] || 0
        return (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              href={`/dashboard/category/${cat.slug}`}
              className="group relative flex flex-col justify-between p-4 rounded-xl border border-white/6 hover:border-white/16 transition-all duration-200 overflow-hidden hover:-translate-y-0.5 hover:shadow-lg"
              style={{ backgroundColor: "oklch(0.10 0.008 264)" }}
            >
              {/* Subtle color wash */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: `radial-gradient(circle at 0% 100%, ${cat.bgColor}, transparent 70%)` }}
              />

              {/* Color bar top */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: cat.color }}
              />

              <div className="relative">
                <div
                  className="font-bebas text-xl tracking-wide leading-none mb-2"
                  style={{ color: cat.color }}
                >
                  {cat.label}
                </div>
                <div className="text-white/30 text-xs font-mono-date">
                  {count} klipp
                </div>
              </div>

              <ChevronRight
                size={14}
                className="relative mt-3 opacity-0 group-hover:opacity-60 transition-all duration-200 group-hover:translate-x-0.5"
                style={{ color: cat.color }}
              />
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}
