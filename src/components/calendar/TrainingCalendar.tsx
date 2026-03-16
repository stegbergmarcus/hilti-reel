"use client"

import { useState } from "react"
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameMonth, isToday } from "date-fns"
import { sv } from "date-fns/locale"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { VideosByDate } from "@/types"

interface TrainingCalendarProps {
  videosByDate: VideosByDate
  onDateSelect: (date: string) => void
  selectedDate: string | null
}

const WEEKDAYS = ["M", "T", "O", "T", "F", "L", "S"]

export default function TrainingCalendar({
  videosByDate,
  onDateSelect,
  selectedDate,
}: TrainingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  })

  const firstDayOfWeek = (getDay(startOfMonth(currentMonth)) + 6) % 7

  const prevMonth = () =>
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  const nextMonth = () =>
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))

  const trainingDaysCount = Object.values(videosByDate).filter(
    (vids) => vids.length > 0
  ).length

  return (
    <div className="bg-[oklch(0.10_0.008_264)] border border-white/6 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-white/6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-white font-semibold capitalize text-sm">
              {format(currentMonth, "MMMM yyyy", { locale: sv })}
            </h2>
            <p className="text-white/25 text-[11px] mt-0.5 font-mono-date">
              {trainingDaysCount} träningsdagar totalt
            </p>
          </div>
          <div className="flex gap-0.5">
            <button
              onClick={prevMonth}
              className="p-2 text-white/30 hover:text-white hover:bg-white/6 rounded-lg transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={nextMonth}
              className="p-2 text-white/30 hover:text-white hover:bg-white/6 rounded-lg transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 mb-1">
          {WEEKDAYS.map((d, i) => (
            <div key={`${d}-${i}`} className="text-center text-[10px] text-white/20 py-1.5 font-medium tracking-widest">
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-0.5">
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {days.map((day) => {
            const dateStr = format(day, "yyyy-MM-dd")
            const hasVideos = !!videosByDate[dateStr]?.length
            const videoCount = videosByDate[dateStr]?.length || 0
            const isSelected = selectedDate === dateStr
            const isTodayDate = isToday(day)
            const inMonth = isSameMonth(day, currentMonth)

            return (
              <button
                key={dateStr}
                onClick={() => hasVideos && onDateSelect(dateStr)}
                disabled={!hasVideos}
                className={`
                  relative flex flex-col items-center justify-center aspect-square rounded-lg text-xs transition-all duration-150
                  ${!inMonth ? "opacity-0 pointer-events-none" : ""}
                  ${isSelected
                    ? "bg-[#e63946] text-white font-semibold"
                    : hasVideos
                    ? "text-white hover:bg-white/10 cursor-pointer"
                    : "text-white/15 cursor-default"
                  }
                  ${isTodayDate && !isSelected ? "ring-1 ring-[#e63946]/40" : ""}
                `}
                style={isSelected ? { boxShadow: "0 2px 12px rgba(230,57,70,0.4)" } : {}}
              >
                <span className={isTodayDate && !isSelected ? "text-[#e63946]" : ""}>
                  {format(day, "d")}
                </span>
                {hasVideos && !isSelected && (
                  <span
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#e63946]"
                    style={{ width: videoCount > 1 ? "6px" : "4px", height: videoCount > 1 ? "6px" : "4px" }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="px-4 pb-4 flex items-center gap-3 text-[10px] text-white/25">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e63946]" />
          Träning med klipp
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded ring-1 ring-[#e63946]/40 inline-flex" />
          Idag
        </span>
      </div>
    </div>
  )
}
