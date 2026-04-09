export type TaskIconInfo = {
  icon: string;
  color: string;
  bg: string;
  label: string;
};

const ICON_MAP: Array<{ keywords: string[]; icon: string; color: string; bg: string; label: string }> = [
  {
    keywords: ["bed", "bett", "sleep", "schlafen", "wake", "aufwachen", "morning", "morgen", "night", "nacht", "rest", "ruhe"],
    icon: "moon",
    color: "#7c3aed",
    bg: "#ede9fe",
    label: "Sleep",
  },
  {
    keywords: ["exercise", "sport", "workout", "gym", "jog", "joggen", "yoga", "stretch", "dehnen", "fitness", "training", "run", "laufen", "rennen"],
    icon: "activity",
    color: "#16a34a",
    bg: "#dcfce7",
    label: "Exercise",
  },
  {
    keywords: ["walk", "spazieren", "spaziergang", "steps", "hike", "wandern", "stroll", "outdoors", "draußen"],
    icon: "map",
    color: "#059669",
    bg: "#d1fae5",
    label: "Walk",
  },
  {
    keywords: ["cook", "kochen", "meal", "mahlzeit", "food", "essen", "eat", "breakfast", "frühstück", "lunch", "mittagessen", "dinner", "abendessen", "recipe", "rezept", "healthy", "gesund", "kitchen", "küche", "bake", "backen"],
    icon: "coffee",
    color: "#ea580c",
    bg: "#ffedd5",
    label: "Food",
  },
  {
    keywords: ["laundry", "wäsche", "wasche", "waschen"],
    icon: "wind",
    color: "#0284c7",
    bg: "#e0f2fe",
    label: "Laundry",
  },
  {
    keywords: ["clean", "putzen", "sauber", "vacuum", "staubsaugen", "mop", "wischen", "tidy", "aufräumen", "aufraumen", "sweep", "fegen", "scrub", "schrubben", "bathroom", "bad", "dishes", "abwaschen", "declutter", "ausmisten", "organize", "organisieren"],
    icon: "wind",
    color: "#0284c7",
    bg: "#e0f2fe",
    label: "Clean",
  },
  {
    keywords: ["read", "lesen", "book", "buch", "study", "lernen", "studieren", "school", "schule", "homework", "hausaufgaben", "class", "kurs", "course", "research", "recherche"],
    icon: "book-open",
    color: "#9333ea",
    bg: "#f3e8ff",
    label: "Study",
  },
  {
    keywords: ["work", "arbeit", "arbeiten", "task", "aufgabe", "project", "projekt", "meeting", "besprechung", "office", "büro", "deadline", "email", "report", "bericht"],
    icon: "briefcase",
    color: "#475569",
    bg: "#f1f5f9",
    label: "Work",
  },
  {
    keywords: ["water", "wasser", "drink", "trinken", "hydrate", "juice", "saft", "glass", "glas"],
    icon: "droplet",
    color: "#0ea5e9",
    bg: "#e0f7ff",
    label: "Hydrate",
  },
  {
    keywords: ["journal", "tagebuch", "write", "schreiben", "diary", "note", "notiz", "log", "reflect", "reflektieren"],
    icon: "edit-3",
    color: "#854d0e",
    bg: "#fef3c7",
    label: "Journal",
  },
  {
    keywords: ["shop", "einkaufen", "einkauf", "grocery", "einkaufsliste", "buy", "kaufen", "market", "markt", "store", "laden", "purchase"],
    icon: "shopping-bag",
    color: "#be185d",
    bg: "#fce7f3",
    label: "Shopping",
  },
  {
    keywords: ["meditate", "meditieren", "meditation", "breathe", "atmen", "mindful", "achtsamkeit", "relax", "entspannen", "calm", "ruhen", "peace", "frieden", "quiet", "stille"],
    icon: "sun",
    color: "#ca8a04",
    bg: "#fef9c3",
    label: "Mindful",
  },
  {
    keywords: ["phone", "anruf", "call", "telefonieren", "contact", "kontakt", "message", "nachricht"],
    icon: "phone",
    color: "#16a34a",
    bg: "#dcfce7",
    label: "Call",
  },
  {
    keywords: ["medicine", "medizin", "pill", "pille", "supplement", "vitamin", "health", "gesundheit", "doctor", "arzt", "medication", "medikament"],
    icon: "heart",
    color: "#dc2626",
    bg: "#fee2e2",
    label: "Health",
  },
  {
    keywords: ["plan", "planen", "goal", "ziel", "target", "habit", "gewohnheit", "routine", "schedule", "zeitplan"],
    icon: "target",
    color: "#4f46e5",
    bg: "#eef2ff",
    label: "Goal",
  },
  {
    keywords: ["music", "musik", "practice", "üben", "instrument", "guitar", "gitarre", "piano", "klavier", "sing", "singen"],
    icon: "music",
    color: "#7c3aed",
    bg: "#ede9fe",
    label: "Music",
  },
  {
    keywords: ["pet", "tier", "dog", "hund", "cat", "katze", "animal", "feed", "füttern", "walk dog"],
    icon: "feather",
    color: "#92400e",
    bg: "#fef3c7",
    label: "Pet",
  },
  {
    keywords: ["shower", "duschen", "dusche", "bath", "bad", "hygiene", "skincare", "pflege", "groom", "pflegen"],
    icon: "cloud-drizzle",
    color: "#0ea5e9",
    bg: "#e0f7ff",
    label: "Hygiene",
  },
];

const DEFAULT_ICON: TaskIconInfo = {
  icon: "check-circle",
  color: "#6366f1",
  bg: "#eef2ff",
  label: "Task",
};

export function getTaskIcon(title: string): TaskIconInfo {
  const lower = title.toLowerCase();
  for (const mapping of ICON_MAP) {
    if (mapping.keywords.some((k) => lower.includes(k))) {
      return { icon: mapping.icon, color: mapping.color, bg: mapping.bg, label: mapping.label };
    }
  }
  return DEFAULT_ICON;
}

export function getIconInfoByName(iconName: string): TaskIconInfo | null {
  for (const mapping of ICON_MAP) {
    if (mapping.icon === iconName) {
      return { icon: mapping.icon, color: mapping.color, bg: mapping.bg, label: mapping.label };
    }
  }
  return null;
}

export const ICON_OPTIONS: TaskIconInfo[] = [
  { icon: "activity", color: "#16a34a", bg: "#dcfce7", label: "Exercise" },
  { icon: "coffee", color: "#ea580c", bg: "#ffedd5", label: "Food" },
  { icon: "moon", color: "#7c3aed", bg: "#ede9fe", label: "Sleep" },
  { icon: "wind", color: "#0284c7", bg: "#e0f2fe", label: "Clean" },
  { icon: "book-open", color: "#9333ea", bg: "#f3e8ff", label: "Study" },
  { icon: "briefcase", color: "#475569", bg: "#f1f5f9", label: "Work" },
  { icon: "droplet", color: "#0ea5e9", bg: "#e0f7ff", label: "Hydrate" },
  { icon: "edit-3", color: "#854d0e", bg: "#fef3c7", label: "Journal" },
  { icon: "shopping-bag", color: "#be185d", bg: "#fce7f3", label: "Shop" },
  { icon: "sun", color: "#ca8a04", bg: "#fef9c3", label: "Mindful" },
  { icon: "heart", color: "#dc2626", bg: "#fee2e2", label: "Health" },
  { icon: "target", color: "#4f46e5", bg: "#eef2ff", label: "Goal" },
  { icon: "map", color: "#059669", bg: "#d1fae5", label: "Walk" },
  { icon: "music", color: "#7c3aed", bg: "#ede9fe", label: "Music" },
  { icon: "check-circle", color: "#6366f1", bg: "#eef2ff", label: "Other" },
];
