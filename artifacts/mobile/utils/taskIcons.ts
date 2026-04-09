export type TaskIconInfo = {
  icon: string;
  color: string;
  bg: string;
  label: string;
};

const ICON_MAP: Array<{ keywords: string[]; icon: string; color: string; bg: string; label: string }> = [
  {
    keywords: ["bed", "sleep", "wake", "morning", "night", "rest"],
    icon: "moon",
    color: "#7c3aed",
    bg: "#ede9fe",
    label: "Sleep",
  },
  {
    keywords: ["exercise", "workout", "gym", "jog", "yoga", "stretch", "sport", "fitness", "training", "run"],
    icon: "activity",
    color: "#16a34a",
    bg: "#dcfce7",
    label: "Exercise",
  },
  {
    keywords: ["walk", "steps", "hike", "stroll", "outdoors"],
    icon: "map",
    color: "#059669",
    bg: "#d1fae5",
    label: "Walk",
  },
  {
    keywords: ["cook", "meal", "food", "eat", "breakfast", "lunch", "dinner", "recipe", "healthy", "kitchen", "bake"],
    icon: "coffee",
    color: "#ea580c",
    bg: "#ffedd5",
    label: "Food",
  },
  {
    keywords: ["clean", "laundry", "wash", "vacuum", "mop", "tidy", "sweep", "scrub", "bathroom", "dishes", "declutter", "organize"],
    icon: "wind",
    color: "#0284c7",
    bg: "#e0f2fe",
    label: "Clean",
  },
  {
    keywords: ["read", "book", "study", "learn", "school", "homework", "class", "course", "research"],
    icon: "book-open",
    color: "#9333ea",
    bg: "#f3e8ff",
    label: "Study",
  },
  {
    keywords: ["work", "task", "project", "meeting", "office", "deadline", "email", "report"],
    icon: "briefcase",
    color: "#475569",
    bg: "#f1f5f9",
    label: "Work",
  },
  {
    keywords: ["water", "drink", "hydrate", "juice", "glass"],
    icon: "droplet",
    color: "#0ea5e9",
    bg: "#e0f7ff",
    label: "Hydrate",
  },
  {
    keywords: ["journal", "write", "diary", "note", "log", "reflect"],
    icon: "edit-3",
    color: "#854d0e",
    bg: "#fef3c7",
    label: "Journal",
  },
  {
    keywords: ["shop", "grocery", "buy", "market", "store", "purchase"],
    icon: "shopping-bag",
    color: "#be185d",
    bg: "#fce7f3",
    label: "Shopping",
  },
  {
    keywords: ["meditate", "breathe", "mindful", "relax", "calm", "peace", "quiet"],
    icon: "sun",
    color: "#ca8a04",
    bg: "#fef9c3",
    label: "Mindful",
  },
  {
    keywords: ["phone", "call", "contact", "message"],
    icon: "phone",
    color: "#16a34a",
    bg: "#dcfce7",
    label: "Call",
  },
  {
    keywords: ["medicine", "pill", "supplement", "vitamin", "health", "doctor", "medication"],
    icon: "heart",
    color: "#dc2626",
    bg: "#fee2e2",
    label: "Health",
  },
  {
    keywords: ["plan", "goal", "target", "habit", "routine", "schedule"],
    icon: "target",
    color: "#4f46e5",
    bg: "#eef2ff",
    label: "Goal",
  },
  {
    keywords: ["music", "practice", "instrument", "guitar", "piano", "sing"],
    icon: "music",
    color: "#7c3aed",
    bg: "#ede9fe",
    label: "Music",
  },
  {
    keywords: ["pet", "dog", "cat", "animal", "feed", "walk dog"],
    icon: "feather",
    color: "#92400e",
    bg: "#fef3c7",
    label: "Pet",
  },
  {
    keywords: ["shower", "bath", "hygiene", "skincare", "groom"],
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
