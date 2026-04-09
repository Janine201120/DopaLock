import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type SupportedLanguage = "en" | "de";

const TRANSLATIONS = {
  en: {
    greeting_morning: "Good morning",
    greeting_afternoon: "Good afternoon",
    greeting_evening: "Good evening",
    tagline: "Let's earn your freedom",
    your_tasks: "YOUR TASKS",
    tasks_done: "Tasks done",
    progress: "Progress",
    motivation_start: "Let's get started! 💪",
    motivation_mid: "Keep going! 🌟",
    motivation_almost: "Almost there! 🔥",
    motivation_done: "All done today! 🎉",
    take_photo: "Take a photo",
    add_task: "Add Task",
    blocked_apps: "Blocked Apps",
    blocked_subtitle: "Earn your time. Unlock your apps.",
    apps_locked: "Apps are locked",
    complete_to_unlock: "Complete your tasks to unlock",
    apps_blocked_count: (n: number) => `${n} APP${n !== 1 ? "S" : ""} BLOCKED`,
    tasks_left: (n: number) => `${n} task${n !== 1 ? "s" : ""} left`,
    unlocked: "Unlocked",
    finish_all: "✨ Finish all tasks to unlock everything",
    add_app: "Add App",
    progress_screen: "Progress",
    track_discipline: "Track your discipline",
    day_streak: "Day Streak",
    you_re_great: "You're doing great",
    start_streak: "Start your first streak today",
    start_streak_sub: "Complete all tasks to build your streak and unlock rewards",
    done_today: "Done Today",
    unlocked_this_week: "Unlocked This Week",
    total_tasks_done: "Total Tasks Done",
    screen_time_week: "Screen time this week",
    history_30: "30-Day History",
    friends: "Friends",
    add_friend: "Add Friend",
    weekly_challenge: "Weekly Challenge",
    you_label: "You",
    friend_label: "Friend",
    rewards_screen: "Rewards",
    profile_section: "Profile",
    language_section: "Language",
    upcoming_rewards: "Upcoming Rewards",
    your_boosts: "Your Boosts",
    themes_section: "Themes",
    next_reward: "Next Reward",
    surprise_reward: "Surprise reward",
    keep_streak: "Keep your streak alive!",
    in_x_days: (n: number) => `In ${n} day${n !== 1 ? "s" : ""}`,
    claim_now: "Claim Now!",
    mystery_reward: "Mystery Reward",
    small_surprise: "Small surprise",
    milestone_boost: "Milestone Boost",
    protect_streak: "Protect your streak",
    exclusive_theme: "Exclusive Theme",
    unlock_new_look: "Unlock a new look",
    all_collected: "All claimed!",
    amazing: "Amazing discipline! 🏆",
    your_name: "Your name",
    choose_avatar: "Choose Avatar",
    all_rewards: "All Rewards",
    level_prefix: "Level",
    streak_shield: "Streak Shield",
    task_skip: "Task Skip",
    extra_time: "Extra Time",
    second_chance: "Second Chance",
    skip_task: "Skip any task",
    protects_streak: "Protects your streak",
    extra_access: "+30 min access time",
    restore_task: "Restore a deleted task",
    earn_boosts: "Earn boosts by hitting reward milestones",
    active: "Active",
    free: "Free",
    soon: "Soon",
    locked: "Locked",
    days_to_unlock: (n: number) => `${n} day${n !== 1 ? "s" : ""} to unlock`,
    task_placeholder: "Task name...",
    requires_photo: "Requires photo proof",
    cancel: "Cancel",
    done: "Done",
    photo_proof: "Photo proof",
    confirm: "Confirm",
    retake: "Retake",
    photo_required: "Photo Required",
    photo_required_msg: "Take a photo to complete this task",
    open_camera: "Open Camera",
    boosts_section: "Boosts",
    rewards_collection: "Rewards Collection",
    english: "English",
    german: "Deutsch",
  },
  de: {
    greeting_morning: "Guten Morgen",
    greeting_afternoon: "Guten Nachmittag",
    greeting_evening: "Guten Abend",
    tagline: "Verdiene deine Freiheit",
    your_tasks: "DEINE AUFGABEN",
    tasks_done: "Aufgaben erledigt",
    progress: "Fortschritt",
    motivation_start: "Lass uns loslegen! 💪",
    motivation_mid: "Weiter so! 🌟",
    motivation_almost: "Fast geschafft! 🔥",
    motivation_done: "Heute alles erledigt! 🎉",
    take_photo: "Foto machen",
    add_task: "Aufgabe hinzufügen",
    blocked_apps: "Geblockte Apps",
    blocked_subtitle: "Verdiene deine Zeit. Entsperre deine Apps.",
    apps_locked: "Apps gesperrt",
    complete_to_unlock: "Schließe Aufgaben ab zum Entsperren",
    apps_blocked_count: (n: number) => `${n} APP${n !== 1 ? "S" : ""} GESPERRT`,
    tasks_left: (n: number) => `${n} Aufgabe${n !== 1 ? "n" : ""} übrig`,
    unlocked: "Entsperrt",
    finish_all: "✨ Schließe alle Aufgaben ab",
    add_app: "App hinzufügen",
    progress_screen: "Fortschritt",
    track_discipline: "Verfolge deine Disziplin",
    day_streak: "Tage-Streak",
    you_re_great: "Weiter so!",
    start_streak: "Starte deinen ersten Streak heute",
    start_streak_sub: "Erledige alle Aufgaben um Belohnungen freizuschalten",
    done_today: "Heute erledigt",
    unlocked_this_week: "Diese Woche entsperrt",
    total_tasks_done: "Aufgaben gesamt",
    screen_time_week: "Bildschirmzeit diese Woche",
    history_30: "30-Tage-Verlauf",
    friends: "Freunde",
    add_friend: "Freund hinzufügen",
    weekly_challenge: "Wöchentliche Challenge",
    you_label: "Du",
    friend_label: "Freund",
    rewards_screen: "Belohnungen",
    profile_section: "Profil",
    language_section: "Sprache",
    upcoming_rewards: "Kommende Belohnungen",
    your_boosts: "Deine Boosts",
    themes_section: "Designs",
    next_reward: "Nächste Belohnung",
    surprise_reward: "Überraschung",
    keep_streak: "Halte deinen Streak am Leben!",
    in_x_days: (n: number) => `In ${n} Tag${n !== 1 ? "en" : ""}`,
    claim_now: "Jetzt einlösen!",
    mystery_reward: "Mystery-Belohnung",
    small_surprise: "Kleine Überraschung",
    milestone_boost: "Meilenstein-Boost",
    protect_streak: "Schütze deinen Streak",
    exclusive_theme: "Exklusives Design",
    unlock_new_look: "Neues Design freischalten",
    all_collected: "Alle eingelöst!",
    amazing: "Erstaunliche Disziplin! 🏆",
    your_name: "Dein Name",
    choose_avatar: "Avatar wählen",
    all_rewards: "Alle Belohnungen",
    level_prefix: "Level",
    streak_shield: "Streak-Schutz",
    task_skip: "Aufgabe überspringen",
    extra_time: "Extra Zeit",
    second_chance: "Zweite Chance",
    skip_task: "Jede Aufgabe überspringen",
    protects_streak: "Schützt deinen Streak",
    extra_access: "+30 Min. extra App-Zeit",
    restore_task: "Gelöschte Aufgabe wiederherstellen",
    earn_boosts: "Verdiene Boosts durch Belohnungs-Meilensteine",
    active: "Aktiv",
    free: "Kostenlos",
    soon: "Bald",
    locked: "Gesperrt",
    days_to_unlock: (n: number) => `${n} Tag${n !== 1 ? "e" : ""} bis zur Freischaltung`,
    task_placeholder: "Aufgabenname...",
    requires_photo: "Foto-Beweis erforderlich",
    cancel: "Abbrechen",
    done: "Fertig",
    photo_proof: "Foto-Beweis",
    confirm: "Bestätigen",
    retake: "Wiederholen",
    photo_required: "Foto erforderlich",
    photo_required_msg: "Mache ein Foto um diese Aufgabe abzuschließen",
    open_camera: "Kamera öffnen",
    boosts_section: "Boosts",
    rewards_collection: "Belohnungssammlung",
    english: "English",
    german: "Deutsch",
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.en;
export type Translations = typeof TRANSLATIONS.en;

type LanguageContextType = {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

const STORAGE_KEY = "@focuslock:language";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<SupportedLanguage>("en");

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored === "en" || stored === "de") {
        setLanguageState(stored);
      }
    });
  }, []);

  const setLanguage = useCallback(async (lang: SupportedLanguage) => {
    setLanguageState(lang);
    await AsyncStorage.setItem(STORAGE_KEY, lang);
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: TRANSLATIONS[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
