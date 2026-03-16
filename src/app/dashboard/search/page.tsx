import { searchVideos, getCachedVideos } from "@/lib/cache"
import VideoGrid from "@/components/video/VideoGrid"
import SearchBar from "@/components/search/SearchBar"
import { Suspense } from "react"
import { VideoGridSkeleton } from "@/components/video/VideoSkeleton"

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams
  const videos = q ? await searchVideos(q) : await getCachedVideos()

  return (
    <div className="space-y-7">
      <div>
        <p className="text-white/35 text-[11px] uppercase tracking-widest font-medium mb-0.5">Bibliotek</p>
        <h1 className="font-bebas text-4xl tracking-wide text-white mb-5">Sök tekniker</h1>
        <Suspense>
          <SearchBar defaultValue={q} />
        </Suspense>
      </div>

      <div>
        {q && (
          <p className="text-white/30 text-xs font-mono-date mb-4 tracking-wide">
            {videos.length} {videos.length === 1 ? "resultat" : "resultat"} för &quot;{q}&quot;
          </p>
        )}
        <Suspense fallback={<VideoGridSkeleton />}>
          <VideoGrid
            videos={videos}
            emptyMessage={q ? `Inga klipp för "${q}"` : "Inga klipp tillgängliga"}
          />
        </Suspense>
      </div>
    </div>
  )
}
