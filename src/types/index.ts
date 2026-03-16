export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoId: string;
  trainingDate: string; // "yyyy-MM-dd"
  publishedAt: string; // ISO 8601
  categories: string[];
}

export interface VideosByDate {
  [date: string]: Video[];
}

export interface CategoryInfo {
  slug: string;
  label: string;
  color: string;
  bgColor: string;
  keywords: string[];
}

export interface AuthState {
  isAuthenticated: boolean;
  error?: string;
}
