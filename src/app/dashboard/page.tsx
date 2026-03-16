import { getVideosByDate, getCachedVideos } from "@/lib/cache"
import DashboardClient from "./DashboardClient"

export const revalidate = 3600

export default async function DashboardPage() {
  const [videosByDate, allVideos] = await Promise.all([
    getVideosByDate(),
    getCachedVideos(),
  ])

  const sorted = [...allVideos].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )

  return (
    <DashboardClient
      videosByDate={videosByDate}
      allVideos={sorted}
    />
  )
}
