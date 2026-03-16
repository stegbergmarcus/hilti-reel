"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { motion, AnimatePresence } from "framer-motion"
import { X, CalendarDays, ExternalLink } from "lucide-react"
import { Video } from "@/types"
import { formatTrainingDate, cleanVideoTitle } from "@/lib/utils"
import { getCategoryBySlug, OVRIGT } from "@/lib/categories"

interface VideoModalProps {
  video: Video | null
  onClose: () => void
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
  return (
    <Dialog.Root open={!!video} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {video && (
          <Dialog.Portal forceMount>

            {/* Backdrop */}
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-50"
                style={{ background: "rgba(4, 4, 8, 0.93)", backdropFilter: "blur(12px)" }}
              />
            </Dialog.Overlay>

            {/* Close button — floats outside the card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.15 }}
              className="fixed top-4 right-4 z-[60]"
            >
              <Dialog.Close asChild>
                <button className="flex items-center gap-2 px-3 py-2 text-white/40 hover:text-white bg-white/5 hover:bg-white/10 border border-white/8 rounded-xl transition-all text-xs font-medium backdrop-blur-sm">
                  <X size={14} />
                  <span className="hidden sm:inline">Stäng</span>
                  <kbd className="hidden sm:inline text-[10px] text-white/20 border border-white/10 rounded px-1 py-0.5">Esc</kbd>
                </button>
              </Dialog.Close>
            </motion.div>

            {/* Modal */}
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-5xl px-3 sm:px-5 outline-none"
              >
                <div
                  className="rounded-2xl overflow-hidden border border-white/8 shadow-2xl"
                  style={{
                    backgroundColor: "oklch(0.08 0.01 264)",
                    boxShadow: "0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)",
                  }}
                >
                  {/* Red top accent line */}
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-[#e63946]/60 to-transparent" />

                  {/* Video player */}
                  <div className="relative bg-black aspect-video w-full">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1&color=white`}
                      className="absolute inset-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>

                  {/* Info panel */}
                  <div className="px-5 py-4 sm:px-6 sm:py-5">
                    <div className="flex items-start gap-4">

                      {/* Red left accent bar */}
                      <div
                        className="hidden sm:block w-0.5 self-stretch rounded-full flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: "#e63946", boxShadow: "0 0 8px rgba(230,57,70,0.5)" }}
                      />

                      <div className="flex-1 min-w-0">
                        {/* Title */}
                        <Dialog.Title className="font-bebas text-2xl sm:text-3xl tracking-wide text-white leading-none mb-2">
                          {cleanVideoTitle(video.title)}
                        </Dialog.Title>

                        {/* Meta row */}
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span className="flex items-center gap-1.5 text-white/30 text-xs font-mono-date">
                            <CalendarDays size={11} />
                            {formatTrainingDate(video.trainingDate)}
                          </span>

                          {/* Divider */}
                          {video.categories.length > 0 && (
                            <span className="w-px h-3 bg-white/10" />
                          )}

                          {/* Category badges */}
                          <div className="flex flex-wrap gap-1.5">
                            {video.categories.map((slug) => {
                              const cat = getCategoryBySlug(slug) || OVRIGT
                              return (
                                <span
                                  key={slug}
                                  className="text-[10px] px-2.5 py-0.5 rounded-full font-semibold tracking-wider"
                                  style={{
                                    color: cat.color,
                                    backgroundColor: cat.bgColor,
                                    border: `1px solid ${cat.color}25`,
                                  }}
                                >
                                  {cat.label.toUpperCase()}
                                </span>
                              )
                            })}
                          </div>
                        </div>

                        {/* Description */}
                        {video.description && (
                          <p className="text-white/25 text-xs leading-relaxed line-clamp-2">
                            {video.description}
                          </p>
                        )}
                      </div>

                      {/* Open on YouTube */}
                      <a
                        href={`https://www.youtube.com/watch?v=${video.videoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-white/25 hover:text-white border border-white/8 hover:border-white/20 rounded-lg transition-all text-xs"
                      >
                        <ExternalLink size={12} />
                        <span className="hidden sm:inline">YouTube</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>

          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
