import { getVideosByCategory } from "@/lib/cache"
import { getCategoryBySlug, OVRIGT } from "@/lib/categories"
import VideoGrid from "@/components/video/VideoGrid"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = getCategoryBySlug(slug) || OVRIGT
  const videos = await getVideosByCategory(slug)

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-white/30 hover:text-white transition-colors text-xs mb-5 group"
        >
          <ChevronLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          Tillbaka till Hilti Reel
        </Link>

        <div className="flex items-baseline gap-4">
          <h1
            className="font-bebas text-5xl sm:text-6xl tracking-wide leading-none"
            style={{ color: category.color, textShadow: `0 0 40px ${category.color}40` }}
          >
            {category.label.toUpperCase()}
          </h1>
          <span className="text-white/25 text-sm font-mono-date">
            {videos.length} klipp
          </span>
        </div>

        <div
          className="mt-3 h-px w-16"
          style={{ backgroundColor: category.color, boxShadow: `0 0 8px ${category.color}60` }}
        />
      </div>

      <VideoGrid
        videos={videos}
        emptyMessage={`Inga ${category.label.toLowerCase()}-klipp ännu`}
      />
    </div>
  )
}
