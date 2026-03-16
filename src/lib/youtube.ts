import { Video } from "@/types"
import { extractCategories } from "./categories"
import { format, parseISO } from "date-fns"

interface YouTubeSnippet {
  title: string
  description: string
  publishedAt: string
  thumbnails: {
    medium?: { url: string }
    high?: { url: string }
    default?: { url: string }
  }
  resourceId: {
    videoId: string
  }
}

interface YouTubeItem {
  id: string
  snippet: YouTubeSnippet
}

interface YouTubeResponse {
  items: YouTubeItem[]
  nextPageToken?: string
}

export async function fetchPlaylistVideos(): Promise<Video[]> {
  const apiKey = process.env.YOUTUBE_API_KEY
  const playlistId = process.env.YOUTUBE_PLAYLIST_ID

  if (!apiKey || !playlistId) {
    console.warn("YouTube API key or playlist ID not configured")
    return []
  }

  const videos: Video[] = []
  let pageToken: string | undefined = undefined

  do {
    const params = new URLSearchParams({
      part: "snippet,contentDetails",
      playlistId,
      maxResults: "50",
      key: apiKey,
    })

    if (pageToken) {
      params.set("pageToken", pageToken)
    }

    const url = `https://www.googleapis.com/youtube/v3/playlistItems?${params}`

    const response = await fetch(url, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      console.error("YouTube API error:", response.status, await response.text())
      break
    }

    const data: YouTubeResponse = await response.json()

    for (const item of data.items) {
      const snippet = item.snippet
      const videoId = snippet.resourceId.videoId
      const publishedAt = snippet.publishedAt
      const trainingDate = format(parseISO(publishedAt), "yyyy-MM-dd")
      const thumbnailUrl =
        snippet.thumbnails.high?.url ||
        snippet.thumbnails.medium?.url ||
        snippet.thumbnails.default?.url ||
        ""

      videos.push({
        id: item.id,
        title: snippet.title,
        description: snippet.description,
        thumbnailUrl,
        videoId,
        trainingDate,
        publishedAt,
        categories: extractCategories(snippet.title, snippet.description),
      })
    }

    pageToken = data.nextPageToken
  } while (pageToken)

  return videos
}
