import { CategoryInfo } from "@/types"

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "submissions",
    label: "Submissions",
    color: "#e63946",
    bgColor: "rgba(230,57,70,0.15)",
    keywords: [
      "armbar", "armbåg", "armhävstång", "triangle", "triangel", "choke", "strypt",
      "rear naked", "guillotine", "kimura", "americana", "omoplata", "bow and arrow",
      "ezekiel", "darce", "anaconda", "north south", "brabo", "inlåsning", "submission",
      "tapout", "tapp", "kran", "kväv"
    ],
  },
  {
    slug: "guard",
    label: "Guard",
    color: "#4361ee",
    bgColor: "rgba(67,97,238,0.15)",
    keywords: [
      "guard", "closed guard", "stängd guard", "open guard", "öppen guard",
      "half guard", "halvguard", "spider guard", "butterfly", "fjäril",
      "lasso", "de la riva", "dlr", "x-guard", "50/50", "rubber guard",
      "worm guard", "lapel guard"
    ],
  },
  {
    slug: "guard_passing",
    label: "Guardpass",
    color: "#f77f00",
    bgColor: "rgba(247,127,0,0.15)",
    keywords: [
      "guard pass", "passning", "passera", "torreando", "stack pass", "knee slice",
      "knee cut", "x-pass", "leg drag", "over under", "smash pass", "pressure pass",
      "split pass", "double under"
    ],
  },
  {
    slug: "sweeps",
    label: "Svep",
    color: "#7b2d8b",
    bgColor: "rgba(123,45,139,0.15)",
    keywords: [
      "sweep", "svep", "scissor sweep", "sax", "elevator sweep", "pendulum",
      "hip bump", "flower sweep", "tripod", "sickle", "berimbolo", "omoplata sweep"
    ],
  },
  {
    slug: "takedowns",
    label: "Nedtagningar",
    color: "#2a9d8f",
    bgColor: "rgba(42,157,143,0.15)",
    keywords: [
      "takedown", "nedtagning", "double leg", "single leg", "shot", "wrestling",
      "hip throw", "kast", "foot sweep", "judo", "osoto", "seoi nage", "snap down",
      "sprawl", "clinch", "thai", "fireman"
    ],
  },
  {
    slug: "mount",
    label: "Mount",
    color: "#e9c46a",
    bgColor: "rgba(233,196,106,0.15)",
    keywords: [
      "mount", "full mount", "high mount", "technical mount", "s-mount",
      "mounted", "sadelläge", "sadel"
    ],
  },
  {
    slug: "back_control",
    label: "Ryggkontroll",
    color: "#e76f51",
    bgColor: "rgba(231,111,81,0.15)",
    keywords: [
      "back", "back control", "rygg", "ryggkontroll", "back take", "backtake",
      "body triangle", "hooks", "kroppstriangel", "seat belt", "harness"
    ],
  },
  {
    slug: "escapes",
    label: "Escapes",
    color: "#06d6a0",
    bgColor: "rgba(6,214,160,0.15)",
    keywords: [
      "escape", "flykt", "ursläppning", "bridge", "hip escape", "shrimp",
      "elbow knee", "guard recovery", "recover guard", "roll escape", "trap and roll"
    ],
  },
  {
    slug: "positions",
    label: "Positioner",
    color: "#118ab2",
    bgColor: "rgba(17,138,178,0.15)",
    keywords: [
      "position", "side control", "sidokontroll", "knee on belly", "knä på mage",
      "north south", "turtle", "sköldpadda", "quarter guard", "deep half"
    ],
  },
  {
    slug: "leg_locks",
    label: "Benlåsningar",
    color: "#9b5de5",
    bgColor: "rgba(155,93,229,0.15)",
    keywords: [
      "leg lock", "benlåsning", "heel hook", "kneebar", "knee bar", "ankle lock",
      "achilles", "straight ankle", "outside heel hook", "inside heel hook",
      "saddle", "ashi garami", "reap", "calf slicer"
    ],
  },
]

export function extractCategories(title: string, description: string): string[] {
  const text = (title + " " + description).toLowerCase()
  const found: string[] = []

  for (const category of CATEGORIES) {
    if (category.keywords.some((kw) => text.includes(kw.toLowerCase()))) {
      found.push(category.slug)
    }
  }

  return found.length > 0 ? found : ["ovrigt"]
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug)
}

export const OVRIGT: CategoryInfo = {
  slug: "ovrigt",
  label: "Övrigt",
  color: "#6b7280",
  bgColor: "rgba(107,114,128,0.15)",
  keywords: [],
}
