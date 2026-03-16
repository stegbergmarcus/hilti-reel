import { unstable_cache } from "next/cache"
import { fetchPlaylistVideos } from "./youtube"
import { Video, VideosByDate } from "@/types"

export const getCachedVideos = unstable_cache(
  async (): Promise<Video[]> => {
    try {
      return await fetchPlaylistVideos()
    } catch (error) {
      console.error("Failed to fetch videos:", error)
      return []
    }
  },
  ["youtube-videos"],
  { revalidate: 3600 }
)

export async function getVideosByDate(): Promise<VideosByDate> {
  const videos = await getCachedVideos()
  const byDate: VideosByDate = {}

  for (const video of videos) {
    if (!byDate[video.trainingDate]) {
      byDate[video.trainingDate] = []
    }
    byDate[video.trainingDate].push(video)
  }

  return byDate
}

export async function getVideosByCategory(categorySlug: string): Promise<Video[]> {
  const videos = await getCachedVideos()
  return videos.filter((v) => v.categories.includes(categorySlug))
}

export async function searchVideos(query: string): Promise<Video[]> {
  const videos = await getCachedVideos()
  const q = query.toLowerCase()
  return videos.filter(
    (v) =>
      v.title.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q) ||
      v.categories.some((c) => c.toLowerCase().includes(q))
  )
}
