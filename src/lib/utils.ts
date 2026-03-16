import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, parseISO } from "date-fns"
import { sv } from "date-fns/locale"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTrainingDate(dateStr: string): string {
  try {
    const date = parseISO(dateStr)
    return format(date, "d MMMM yyyy", { locale: sv })
  } catch {
    return dateStr
  }
}

// Strips day names, dates and noise from YouTube-uploaded clip titles.
// e.g. "Triangel, måndag" → "Triangel"
//      "Armbar - tisdag 12/3" → "Armbar"
const DAY_PATTERN =
  /[\s,\-–]+(?:måndag|tisdag|onsdag|torsdag|fredag|lördag|söndag|mån|tis|ons|tor|fre|lör|sön)(?:\s+\d{1,2}[/\-.]\d{1,2}(?:[/\-.]\d{2,4})?)?\.?\s*$/i

const DATE_SUFFIX_PATTERN =
  /[\s,\-–]+\d{1,2}[/\-.]\d{1,2}(?:[/\-.]\d{2,4})?\s*$/

export function cleanVideoTitle(title: string): string {
  return title
    .replace(DAY_PATTERN, "")
    .replace(DATE_SUFFIX_PATTERN, "")
    .replace(/[,\s\-–]+$/, "")
    .trim()
}

export function toSlug(str: string): string {
  return str
    .toLowerCase()
    .replace(/å/g, "a")
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
}
