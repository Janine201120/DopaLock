import { type ThemeName } from "@/constants/colors";

export type TaskCategory = "Selftime" | "Cleaning" | "Work" | "Goals" | "Health";

export const CATEGORY_ICON: Record<TaskCategory, string> = {
  Selftime: "edit-3",
  Cleaning: "wind",
  Work: "briefcase",
  Goals: "target",
  Health: "heart",
};

export const CATEGORY_POINTS: Record<TaskCategory, number> = {
  Selftime: 1,
  Cleaning: 3,
  Work: 3,
  Goals: 2,
  Health: 2,
};

export const CATEGORY_LABEL: Record<TaskCategory, string> = {
  Selftime: "Self-time",
  Cleaning: "Cleaning",
  Work: "Work",
  Goals: "Goals",
  Health: "Health",
};

export const CATEGORY_EMOJI: Record<TaskCategory, string> = {
  Selftime: "🎨",
  Cleaning: "🧹",
  Work: "💼",
  Goals: "🎯",
  Health: "💪",
};

export const CATEGORY_THEME_COLORS: Record<ThemeName, Record<TaskCategory, string>> = {
  floral: {
    Selftime: "#be185d",
    Cleaning: "#7c3aed",
    Work: "#9d174d",
    Goals: "#6d28d9",
    Health: "#b91c1c",
  },
  forest: {
    Selftime: "#a8c4b0",
    Cleaning: "#c4dac8",
    Work: "#d0c4bc",
    Goals: "#b4c8b4",
    Health: "#b8d4bc",
  },
  default: {
    Selftime: "#15803d",
    Cleaning: "#0f766e",
    Work: "#1d4ed8",
    Goals: "#6d28d9",
    Health: "#be185d",
  },
  fruit: {
    Selftime: "#7e22ce",
    Cleaning: "#15803d",
    Work: "#b91c1c",
    Goals: "#c2410c",
    Health: "#9d174d",
  },
  cleangirl: {
    Selftime: "#9a6830",
    Cleaning: "#7a5030",
    Work: "#a06840",
    Goals: "#b07830",
    Health: "#907050",
  },
  soft: {
    Selftime: "#c4b0f8",
    Cleaning: "#a8c0f8",
    Work: "#e0a8f8",
    Goals: "#d0a0f4",
    Health: "#c8a0f0",
  },
  minimal: {
    Selftime: "#e4e4e7",
    Cleaning: "#d4d4d8",
    Work: "#a1a1aa",
    Goals: "#e4e4e7",
    Health: "#d4d4d8",
  },
  autumn: {
    Selftime: "#b45309",
    Cleaning: "#c2410c",
    Work: "#92400e",
    Goals: "#9b1c1c",
    Health: "#065f46",
  },
  summer: {
    Selftime: "#9a7020",
    Cleaning: "#9a4060",
    Work: "#9a6040",
    Goals: "#406068",
    Health: "#405870",
  },
  christmas: {
    Selftime: "#4a72a8",
    Cleaning: "#2045a0",
    Work: "#2563a8",
    Goals: "#1e5080",
    Health: "#3060a0",
  },
};

const CATEGORY_KEYWORDS: Record<TaskCategory, string[]> = {
  Selftime: [
    "draw", "drawing", "paint", "painting", "art", "sketch", "sketching", "creative", "creativity",
    "read", "reading", "book", "journal", "diary", "write", "writing", "poem", "poetry",
    "music", "sing", "singing", "guitar", "piano", "violin", "instrument", "dance", "dancing",
    "meditate", "meditation", "meditat", "mindful", "mindfulness", "relax", "relaxing", "relaxation",
    "hobby", "craft", "crafting", "knit", "knitting", "sew", "sewing",
    "photography", "film", "movie", "series", "podcast", "podcast",
    "walk", "stroll", "nature", "park", "garden", "gardening",
    "spa", "massage", "self care", "selfcare", "pampering", "face mask",
    "lesen", "buch", "malen", "zeichnen", "basteln", "spazieren", "entspannen", "meditieren", "tagebuch",
    "lire", "peindre", "dessiner", "méditer", "se détendre", "promenade",
    "leer", "pintar", "dibujar", "meditar", "relajar", "pasear",
  ],
  Cleaning: [
    "clean", "cleaning", "tidy", "tidying", "sweep", "sweeping",
    "vacuum", "vacuuming", "mop", "mopping", "scrub", "scrubbing",
    "dishes", "dishwasher", "laundry", "washing clothes", "ironing",
    "organize", "organizing", "organise", "organising", "declutter", "decluttering",
    "trash", "garbage", "rubbish", "recycling", "waste",
    "bathroom", "toilet", "kitchen", "bedroom", "living room", "dust", "dusting", "wipe", "wiping",
    "putzen", "aufräumen", "wäsche", "waschen", "bügeln", "staubsaugen", "kehren", "wischen",
    "nettoyer", "ranger", "lessive", "balayer", "aspirer", "faire le ménage",
    "limpiar", "barrer", "fregar", "aspirar", "ordenar", "hacer la limpieza",
  ],
  Work: [
    "work", "working", "office", "job", "task", "project", "meeting", "conference",
    "call", "email", "emails", "report", "presentation", "deadline", "deliver",
    "study", "studying", "learn", "learning", "homework", "school", "university", "college",
    "course", "class", "exam", "test", "quiz", "research", "assignment",
    "code", "coding", "programming", "develop", "development", "deploy",
    "arbeit", "arbeiten", "büro", "schule", "lernen", "studieren", "hausaufgaben", "aufgabe",
    "travail", "travailler", "bureau", "école", "apprendre", "étudier", "devoir",
    "trabajo", "trabajar", "oficina", "escuela", "aprender", "estudiar", "tarea",
  ],
  Goals: [
    "goal", "goals", "habit", "habits", "routine", "plan", "planning", "schedule",
    "budget", "budgeting", "save", "saving", "savings", "invest", "investing", "finance",
    "morning routine", "evening routine", "night routine",
    "challenge", "milestone", "achievement", "vision", "vision board",
    "gratitude", "affirmation", "reflect", "reflection", "intention",
    "ziel", "gewohnheit", "planen", "sparen", "haushaltsbuch",
    "objectif", "habitude", "planifier", "épargner", "budget",
    "objetivo", "hábito", "planificar", "ahorrar", "meta",
  ],
  Health: [
    "exercise", "workout", "gym", "fitness", "sport", "run", "running",
    "jog", "jogging", "swim", "swimming", "cycle", "cycling", "bike", "biking",
    "yoga", "pilates", "stretch", "stretching", "strength", "weight", "weightlifting",
    "eat", "eating", "meal", "food", "breakfast", "lunch", "dinner", "snack",
    "cook", "cooking", "prepare", "healthy", "nutrition", "diet", "calories",
    "water", "hydrate", "hydration", "drink water",
    "sleep", "sleeping", "bed", "wake up", "nap", "rest",
    "vitamin", "vitamins", "supplement", "supplements", "medicine", "medication",
    "doctor", "dentist", "health", "medical", "therapy", "therapist",
    "shower", "duschen", "dusche", "bath", "hygiene", "skincare",
    "sport", "trainieren", "laufen", "schwimmen", "yoga", "essen", "kochen", "schlafen", "trinken",
    "exercice", "courir", "nager", "manger", "cuisiner", "dormir", "boire",
    "ejercicio", "correr", "nadar", "comer", "cocinar", "dormir", "beber",
  ],
};

const DEFAULT_CATEGORY: TaskCategory = "Goals";

export function classifyTask(title: string): TaskCategory {
  const lower = title.toLowerCase().trim();
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS) as [TaskCategory, string[]][]) {
    if (keywords.some((k) => lower.includes(k))) {
      return cat;
    }
  }
  return DEFAULT_CATEGORY;
}

export function getCategoryIconColor(category: TaskCategory, themeName: ThemeName): string {
  return CATEGORY_THEME_COLORS[themeName]?.[category] ?? "#6366f1";
}

export type TaskIconInfo = {
  icon: string;
  color: string;
  bg: string;
  label: string;
};

export function getTaskIcon(title: string): TaskIconInfo {
  const cat = classifyTask(title);
  return {
    icon: CATEGORY_ICON[cat],
    color: "#6366f1",
    bg: "#eef2ff",
    label: CATEGORY_LABEL[cat],
  };
}

export function getIconInfoByName(iconName: string): TaskIconInfo | null {
  for (const [, icon] of Object.entries(CATEGORY_ICON)) {
    if (icon === iconName) {
      return { icon: iconName, color: "#6366f1", bg: "#eef2ff", label: iconName };
    }
  }
  return null;
}
