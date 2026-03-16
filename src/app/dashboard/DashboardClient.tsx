"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Video, VideosByDate } from "@/types"
import VideoGrid from "@/components/video/VideoGrid"
import VideoModal from "@/components/video/VideoModal"
import TrainingCalendar from "@/components/calendar/TrainingCalendar"
import { CATEGORIES, getCategoryBySlug, OVRIGT } from "@/lib/categories"
import { formatTrainingDate, cleanVideoTitle } from "@/lib/utils"
import { Play, CalendarDays, ChevronDown, ChevronRight } from "lucide-react"
import { format } from "date-fns"
import { sv } from "date-fns/locale"

interface DashboardClientProps {
  videosByDate: VideosByDate
  allVideos: Video[]
}

export default function DashboardClient({ videosByDate, allVideos }: DashboardClientProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [heroVideo, setHeroVideo] = useState<Video | null>(null)
  const [showCalendar, setShowCalendar] = useState(false)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const featured = allVideos[0]

  // Filter videos
  const filteredVideos = activeCategory
    ? allVideos.filter((v) => v.categories.includes(activeCategory))
    : selectedDate
    ? videosByDate[selectedDate] || []
    : allVideos

  const activeCatInfo = activeCategory ? getCategoryBySlug(activeCategory) : null

  function handleDateSelect(date: string) {
    setSelectedDate(date)
    setActiveCategory(null)
    setShowCalendar(false)
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  function handleCategorySelect(slug: string | null) {
    setActiveCategory(slug)
    setSelectedDate(null)
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  // Count per category
  const catCounts: Record<string, number> = {}
  for (const v of allVideos) {
    for (const c of v.categories) {
      catCounts[c] = (catCounts[c] || 0) + 1
    }
  }

  const trainingDates = Object.keys(videosByDate).sort().reverse()

  return (
    <div className="space-y-0">

      {/* ── HERO ── */}
      {featured && (
        <section className="relative -mx-4 sm:-mx-6 mb-8 overflow-hidden" style={{ height: "min(56vw, 480px)" }}>
          {/* Thumbnail */}
          <Image
            src={featured.thumbnailUrl}
            alt={featured.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />

          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to top, oklch(0.06 0.008 264) 0%, oklch(0.06 0.008 264) 5%, transparent 55%)"
            }}
          />

          {/* Diagonal stripe */}
          <div className="absolute inset-0 stripe-bg opacity-40 pointer-events-none" />

          {/* Content */}
          <div className="absolute inset-0 flex items-end pb-10 px-6 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[#e63946] text-[10px] font-semibold tracking-[0.25em] uppercase">
                  Senaste klippet
                </span>
                <span className="text-white/20 text-[10px]">·</span>
                <span className="text-white/30 text-[10px] font-mono-date tracking-wide">
                  {formatTrainingDate(featured.trainingDate)}
                </span>
              </div>

              <h2 className="font-bebas text-3xl sm:text-5xl tracking-wide text-white leading-none mb-4">
                {cleanVideoTitle(featured.title)}
              </h2>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {featured.categories.slice(0, 3).map((slug) => {
                  const cat = getCategoryBySlug(slug) || OVRIGT
                  return (
                    <span
                      key={slug}
                      className="text-[10px] px-2.5 py-0.5 rounded-full font-semibold tracking-wide"
                      style={{ color: cat.color, backgroundColor: cat.bgColor, border: `1px solid ${cat.color}30` }}
                    >
                      {cat.label.toUpperCase()}
                    </span>
                  )
                })}
              </div>

              <button
                onClick={() => setHeroVideo(featured)}
                className="group flex items-center gap-2.5 bg-white text-black font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-white/90 transition-all"
                style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}
              >
                <Play size={14} fill="black" className="translate-x-0.5 group-hover:scale-110 transition-transform" />
                Spela upp
              </button>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── CATEGORY FILTER PILLS ── */}
      <div className="relative mb-6">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-[oklch(0.06_0.008_264)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-[oklch(0.06_0.008_264)] to-transparent z-10 pointer-events-none" />

        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
          {/* All */}
          <button
            onClick={() => handleCategorySelect(null)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
              !activeCategory && !selectedDate
                ? "bg-white text-black border-transparent"
                : "text-white/50 border-white/10 hover:text-white hover:border-white/20 bg-transparent"
            }`}
          >
            Alla
          </button>

          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.slug
            const count = catCounts[cat.slug] || 0
            if (count === 0) return null
            return (
              <button
                key={cat.slug}
                onClick={() => handleCategorySelect(isActive ? null : cat.slug)}
                className="shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all border"
                style={
                  isActive
                    ? { backgroundColor: cat.color, color: "#fff", borderColor: "transparent" }
                    : { color: cat.color, borderColor: `${cat.color}30`, backgroundColor: cat.bgColor }
                }
              >
                {cat.label}
                <span
                  className="text-[10px] opacity-60"
                  style={{ color: isActive ? "#fff" : cat.color }}
                >
                  {count}
                </span>
              </button>
            )
          })}

          {/* Calendar toggle */}
          <div className="w-px h-5 bg-white/10 shrink-0 mx-1" />
          <button
            onClick={() => {
              setShowCalendar((v) => !v)
              setActiveCategory(null)
            }}
            className={`shrink-0 flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
              showCalendar || selectedDate
                ? "bg-[#e63946]/15 text-[#e63946] border-[#e63946]/30"
                : "text-white/50 border-white/10 hover:text-white hover:border-white/20"
            }`}
          >
            <CalendarDays size={13} />
            <span className="hidden sm:inline">
              {selectedDate
                ? format(new Date(selectedDate), "d MMM", { locale: sv })
                : "Träningslogg"}
            </span>
            <ChevronDown
              size={13}
              className={`transition-transform ${showCalendar ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* ── CALENDAR (collapsible) ── */}
      <AnimatePresence>
        {showCalendar && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden mb-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4 items-start py-1">
              <TrainingCalendar
                videosByDate={videosByDate}
                onDateSelect={handleDateSelect}
                selectedDate={selectedDate}
              />

              {/* Recent training dates list */}
              <div>
                <p className="text-white/25 text-[11px] uppercase tracking-widest font-medium mb-3">
                  Träningshistorik
                </p>
                <div className="space-y-1 max-h-[260px] overflow-y-auto pr-1">
                  {trainingDates.slice(0, 20).map((date) => {
                    const vids = videosByDate[date]
                    const isSelected = selectedDate === date
                    return (
                      <button
                        key={date}
                        onClick={() => handleDateSelect(date)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all group ${
                          isSelected
                            ? "bg-[#e63946]/15 text-white"
                            : "text-white/50 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <span className="font-mono-date text-xs tracking-wide">
                          {formatTrainingDate(date)}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="text-[10px] text-white/25">
                            {vids.length} klipp
                          </span>
                          <ChevronRight size={12} className="opacity-0 group-hover:opacity-40 transition-opacity" />
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── VIDEO GRID ── */}
      <div ref={gridRef}>
        {/* Section label */}
        <div className="flex items-center justify-between mb-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory ?? selectedDate ?? "all"}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-3"
            >
              {activeCatInfo ? (
                <div
                  className="w-1 h-5 rounded-full"
                  style={{ backgroundColor: activeCatInfo.color }}
                />
              ) : null}
              <div>
                <h2 className="text-white font-semibold text-sm">
                  {selectedDate
                    ? `Träning ${formatTrainingDate(selectedDate)}`
                    : activeCatInfo
                    ? activeCatInfo.label
                    : "Alla klipp"}
                </h2>
                <p className="text-white/25 text-[11px] font-mono-date">
                  {filteredVideos.length} klipp
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {(activeCategory || selectedDate) && (
            <button
              onClick={() => {
                setActiveCategory(null)
                setSelectedDate(null)
              }}
              className="text-white/25 hover:text-white text-xs transition-colors"
            >
              Rensa filter
            </button>
          )}
        </div>

        <VideoGrid
          videos={filteredVideos}
          emptyMessage={
            activeCategory
              ? `Inga ${activeCatInfo?.label.toLowerCase() ?? ""}-klipp ännu`
              : selectedDate
              ? "Inga klipp från denna dag"
              : "Inga klipp tillgängliga"
          }
        />
      </div>

      {/* Hero video modal */}
      <VideoModal video={heroVideo} onClose={() => setHeroVideo(null)} />
    </div>
  )
}
