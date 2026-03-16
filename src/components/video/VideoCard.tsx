"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Play } from "lucide-react"
import { Video } from "@/types"
import { formatTrainingDate, cleanVideoTitle } from "@/lib/utils"
import { getCategoryBySlug, OVRIGT } from "@/lib/categories"

interface VideoCardProps {
  video: Video
  index?: number
  onClick: (video: Video) => void
}

export default function VideoCard({ video, index = 0, onClick }: VideoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer rounded-xl overflow-hidden bg-[oklch(0.10_0.008_264)] border border-white/6 hover:border-white/16 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/60"
      onClick={() => onClick(video)}
    >
      {/* Thumbnail — full bleed with overlay text */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={video.thumbnailUrl || "/placeholder.jpg"}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Permanent bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={false}
            whileHover={{ scale: 1.1 }}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#e63946] rounded-full p-3.5 shadow-xl"
            style={{ boxShadow: "0 4px 24px rgba(230,57,70,0.5)" }}
          >
            <Play size={20} fill="white" className="text-white translate-x-0.5" />
          </motion.div>
        </div>

        {/* Category badges — bottom left on thumbnail */}
        <div className="absolute bottom-2.5 left-3 flex flex-wrap gap-1.5">
          {video.categories.slice(0, 2).map((slug) => {
            const cat = getCategoryBySlug(slug) || OVRIGT
            return (
              <span
                key={slug}
                className="text-[10px] px-2 py-0.5 rounded-full font-semibold tracking-wide backdrop-blur-sm"
                style={{
                  color: cat.color,
                  backgroundColor: `${cat.bgColor}`,
                  border: `1px solid ${cat.color}30`,
                }}
              >
                {cat.label.toUpperCase()}
              </span>
            )
          })}
        </div>
      </div>

      {/* Text area */}
      <div className="px-4 py-3.5">
        <h3 className="text-white/90 font-medium text-sm leading-snug line-clamp-2 group-hover:text-white transition-colors">
          {cleanVideoTitle(video.title)}
        </h3>
        <p className="text-white/25 text-[11px] font-mono-date mt-1.5 tracking-wide">
          {formatTrainingDate(video.trainingDate)}
        </p>
      </div>
    </motion.div>
  )
}
