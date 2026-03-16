"use client"

import { useState } from "react"
import { Video } from "@/types"
import VideoCard from "./VideoCard"
import VideoModal from "./VideoModal"

interface VideoGridProps {
  videos: Video[]
  emptyMessage?: string
}

export default function VideoGrid({ videos, emptyMessage = "Inga klipp hittades" }: VideoGridProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)

  if (videos.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-gray-500 text-lg">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            index={index}
            onClick={setSelectedVideo}
          />
        ))}
      </div>

      <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
    </>
  )
}
