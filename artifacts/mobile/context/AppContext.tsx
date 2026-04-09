import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { type ThemeName } from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { getTaskIcon } from "@/utils/taskIcons";

export type Task = {
  id: string;
  title: string;
  requiresPhoto: boolean;
  completed: boolean;
  photoUri?: string;
  completedAt?: string;
  createdAt: string;
  icon?: string;
  colorIndex?: number;
};

export type BlockedApp = {
  id: string;
  name: string;
  icon: string;
  color: string;
};

export type DayStats = {
  date: string;
  tasksCompleted: number;
  totalTasks: number;
  unlocked: boolean;
};

export type Friend = {
  id: string;
  name: string;
  streak: number;
  avatar: string;
};

export type BoostType = "task_skip" | "streak_shield" | "extra_time" | "second_chance";

export type Boosts = Record<BoostType, number>;

export type RewardTier = "short" | "medium" | "long" | "rare";

export type RewardKind =
  | { type: "boost"; boost: BoostType; amount: number }
  | { type: "theme"; theme: ThemeName }
  | { type: "title"; title: string }
  | { type: "surprise" };

export type ScheduledReward = {
  day: number;
  tier: RewardTier;
  kind: RewardKind;
  label: string;
  description: string;
  claimed: boolean;
  revealed: boolean;
};

export type WeeklyCompetition = {
  weekStartDate: string;
  pendingReward: boolean;
  lastWinner: "you" | "friend" | null;
};

type AppContextType = {
  tasks: Task[];
  blockedApps: BlockedApp[];
  streak: number;
  history: DayStats[];
  friends: Friend[];
  scheduledRewards: ScheduledReward[];
  newReward: ScheduledReward | null;
  userTitle: string;
  userName: string;
  userAvatar: string;
  userPhoto: string | null;
  inviteCode: string;
  allTasksCompleted: boolean;
  totalTasksEver: number;
  boosts: Boosts;
  weeklyCompetition: WeeklyCompetition;
  addTask: (title: string, requiresPhoto: boolean, icon?: string) => void;
  removeTask: (id: string) => void;
  completeTask: (id: string, photoUri?: string) => void;
  uncompleteTask: (id: string) => void;
  addBlockedApp: (app: Omit<BlockedApp, "id">) => void;
  removeBlockedApp: (id: string) => void;
  addFriend: (name: string, streak: number) => void;
  removeFriend: (id: string) => void;
  dismissReward: () => void;
  claimReward: (day: number) => void;
  useBoost: (type: BoostType) => void;
  claimWeeklyReward: () => void;
  updateUserName: (name: string) => void;
  updateUserAvatar: (avatar: string) => void;
  updateUserPhoto: (uri: string | null) => void;
};

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEYS = {
  TASKS: "@focuslock:tasks",
  BLOCKED_APPS: "@focuslock:blocked_apps",
  STREAK: "@focuslock:streak",
  HISTORY: "@focuslock:history",
  LAST_RESET: "@focuslock:last_reset",
  FRIENDS: "@focuslock:friends",
  SCHEDULED_REWARDS: "@focuslock:scheduled_rewards",
  TOTAL_TASKS: "@focuslock:total_tasks",
  BOOSTS: "@focuslock:boosts",
  WEEKLY: "@focuslock:weekly",
  USER_TITLE: "@focuslock:user_title",
  USER_NAME: "@focuslock:user_name",
  USER_AVATAR: "@focuslock:user_avatar",
  USER_PHOTO: "@focuslock:user_photo",
  INVITE_CODE: "@focuslock:invite_code",
};

function generateInviteCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

const DEFAULT_BLOCKED_APPS: BlockedApp[] = [
  { id: "1", name: "Instagram", icon: "instagram", color: "#E1306C" },
  { id: "2", name: "TikTok", icon: "music", color: "#010101" },
  { id: "3", name: "Twitter", icon: "twitter", color: "#1DA1F2" },
  { id: "4", name: "YouTube", icon: "youtube", color: "#FF0000" },
];

const DEFAULT_TASKS: Task[] = [
  {
    id: "default-1",
    title: "Make your bed",
    requiresPhoto: true,
    completed: false,
    createdAt: new Date().toISOString(),
    icon: "moon",
    colorIndex: 0,
  },
  {
    id: "default-2",
    title: "Exercise for 20 minutes",
    requiresPhoto: true,
    completed: false,
    createdAt: new Date().toISOString(),
    icon: "activity",
    colorIndex: 2,
  },
  {
    id: "default-3",
    title: "Prepare a healthy meal",
    requiresPhoto: true,
    completed: false,
    createdAt: new Date().toISOString(),
    icon: "coffee",
    colorIndex: 1,
  },
];

const DEFAULT_BOOSTS: Boosts = {
  task_skip: 0,
  streak_shield: 0,
  extra_time: 0,
  second_chance: 0,
};

const DEFAULT_WEEKLY: WeeklyCompetition = {
  weekStartDate: new Date().toISOString().split("T")[0],
  pendingReward: false,
  lastWinner: null,
};

function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}

const THEME_UNLOCK_DAYS: Record<ThemeName, number> = {
  default: 0,
  floral: 0,
  forest: 0,
  fruit: 2,
  cleangirl: 3,
  ocean: 10,
  soft: 12,
  minimal: 14,
  autumn: 15,
  summer: 18,
  sunset: 20,
  candy: 25,
  christmas: 30,
};

function generateScheduledRewards(): ScheduledReward[] {
  const milestones: Array<{ day: number; tier: RewardTier }> = [
    { day: 4,  tier: "short" },
    { day: 7,  tier: "medium" },
    { day: 14, tier: "medium" },
    { day: 30, tier: "rare" },
    { day: 34, tier: "short" },
    { day: 37, tier: "medium" },
    { day: 44, tier: "long" },
    { day: 60, tier: "rare" },
    { day: 64, tier: "short" },
    { day: 67, tier: "medium" },
    { day: 74, tier: "long" },
    { day: 90, tier: "rare" },
  ];

  const shortPool: RewardKind[] = [
    { type: "boost", boost: "task_skip", amount: 1 },
    { type: "boost", boost: "extra_time", amount: 30 },
    { type: "boost", boost: "second_chance", amount: 1 },
    { type: "theme", theme: "fruit" },
    { type: "theme", theme: "cleangirl" },
  ];

  const mediumPool: RewardKind[] = [
    { type: "boost", boost: "streak_shield", amount: 1 },
    { type: "boost", boost: "task_skip", amount: 2 },
    { type: "boost", boost: "extra_time", amount: 60 },
    { type: "theme", theme: "floral" },
    { type: "theme", theme: "forest" },
    { type: "theme", theme: "ocean" },
    { type: "theme", theme: "soft" },
    { type: "theme", theme: "minimal" },
  ];

  const longPool: RewardKind[] = [
    { type: "boost", boost: "streak_shield", amount: 2 },
    { type: "boost", boost: "task_skip", amount: 3 },
    { type: "title", title: "Consistent" },
    { type: "theme", theme: "autumn" },
    { type: "theme", theme: "summer" },
    { type: "theme", theme: "sunset" },
  ];

  const rarePool: RewardKind[] = [
    { type: "boost", boost: "streak_shield", amount: 3 },
    { type: "title", title: "Unstoppable" },
    { type: "theme", theme: "candy" },
    { type: "theme", theme: "christmas" },
    { type: "surprise" },
  ];

  const poolMap: Record<RewardTier, RewardKind[]> = {
    short: shortPool,
    medium: mediumPool,
    long: longPool,
    rare: rarePool,
  };

  const usedThemes = new Set<ThemeName>();

  function pickKind(pool: RewardKind[]): RewardKind {
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    for (const k of shuffled) {
      if (k.type === "theme" && usedThemes.has(k.theme)) continue;
      if (k.type === "theme") usedThemes.add(k.theme);
      return k;
    }
    return { type: "surprise" };
  }

  function kindToLabel(k: RewardKind, tier: RewardTier): { label: string; description: string } {
    if (k.type === "boost") {
      const names: Record<BoostType, string> = {
        task_skip: "Task Skip",
        streak_shield: "Streak Shield",
        extra_time: "Extra Time",
        second_chance: "Second Chance",
      };
      return {
        label: names[k.boost],
        description: k.boost === "extra_time"
          ? `+${k.amount} minutes of extra app time`
          : `${k.amount}× ${names[k.boost]}`,
      };
    }
    if (k.type === "theme") {
      const themeNames: Record<ThemeName, string> = {
        default: "Classic", floral: "Soft & Floral", minimal: "Minimal Dark",
        forest: "Forest", ocean: "Ocean", sunset: "Sunset",
        cleangirl: "Clean Girl", soft: "Soft Aesthetic", fruit: "Fruit",
        candy: "Candy", christmas: "Christmas", summer: "Summer", autumn: "Autumn",
      };
      return {
        label: `${themeNames[k.theme]} Theme`,
        description: "A brand new look for your app",
      };
    }
    if (k.type === "title") {
      return {
        label: `"${k.title}" Title`,
        description: "Show off your dedication",
      };
    }
    const surpriseLabels = [
      "Surprise Boost", "Mystery Reward", "Bonus Unlock", "Random Gift",
    ];
    return {
      label: surpriseLabels[Math.floor(Math.random() * surpriseLabels.length)],
      description: "Something unexpected awaits you",
    };
  }

  return milestones.map(({ day, tier }) => {
    const kind = pickKind(poolMap[tier]);
    const { label, description } = kindToLabel(kind, tier);
    return { day, tier, kind, label, description, claimed: false, revealed: false };
  });
}

function applyRewardKind(
  kind: RewardKind,
  boosts: Boosts,
  currentUnlockedThemes: ThemeName[],
  setUnlockedThemes: (t: ThemeName[]) => void,
): { newBoosts: Boosts; newTitle?: string } {
  if (kind.type === "boost") {
    const newBoosts = { ...boosts, [kind.boost]: boosts[kind.boost] + kind.amount };
    return { newBoosts };
  }
  if (kind.type === "theme") {
    if (!currentUnlockedThemes.includes(kind.theme)) {
      setUnlockedThemes([...currentUnlockedThemes, kind.theme]);
    }
    return { newBoosts: boosts };
  }
  if (kind.type === "title") {
    return { newBoosts: boosts, newTitle: kind.title };
  }
  const surpriseBoosts: BoostType[] = ["task_skip", "streak_shield", "extra_time", "second_chance"];
  const boost = surpriseBoosts[Math.floor(Math.random() * surpriseBoosts.length)];
  return { newBoosts: { ...boosts, [boost]: boosts[boost] + 1 } };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { setUnlockedThemes, unlockedThemes } = useTheme();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [blockedApps, setBlockedApps] = useState<BlockedApp[]>([]);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState<DayStats[]>([]);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [scheduledRewards, setScheduledRewards] = useState<ScheduledReward[]>([]);
  const [newReward, setNewReward] = useState<ScheduledReward | null>(null);
  const [totalTasksEver, setTotalTasksEver] = useState(0);
  const [boosts, setBoosts] = useState<Boosts>(DEFAULT_BOOSTS);
  const [weeklyCompetition, setWeeklyCompetition] = useState<WeeklyCompetition>(DEFAULT_WEEKLY);
  const [userTitle, setUserTitle] = useState("Beginner");
  const [userName, setUserName] = useState("Lea");
  const [userAvatar, setUserAvatar] = useState("🌸");
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [inviteCode, setInviteCode] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const checkForNewRewards = useCallback(
    (currentStreak: number, rewards: ScheduledReward[]) => {
      const eligible = rewards.find((r) => currentStreak >= r.day && !r.claimed && !r.revealed);
      if (eligible) {
        const updated = rewards.map((r) =>
          r.day === eligible.day ? { ...r, revealed: true } : r,
        );
        setScheduledRewards(updated);
        setNewReward(eligible);
        AsyncStorage.setItem(STORAGE_KEYS.SCHEDULED_REWARDS, JSON.stringify(updated));
      }
    },
    [],
  );

  const loadData = async () => {
    try {
      const [
        storedTasks, storedApps, storedStreak, storedHistory, lastReset,
        storedFriends, storedRewards, storedTotal, storedBoosts, storedWeekly, storedTitle,
        storedUserName, storedUserAvatar, storedUserPhoto, storedInviteCode,
      ] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.TASKS),
        AsyncStorage.getItem(STORAGE_KEYS.BLOCKED_APPS),
        AsyncStorage.getItem(STORAGE_KEYS.STREAK),
        AsyncStorage.getItem(STORAGE_KEYS.HISTORY),
        AsyncStorage.getItem(STORAGE_KEYS.LAST_RESET),
        AsyncStorage.getItem(STORAGE_KEYS.FRIENDS),
        AsyncStorage.getItem(STORAGE_KEYS.SCHEDULED_REWARDS),
        AsyncStorage.getItem(STORAGE_KEYS.TOTAL_TASKS),
        AsyncStorage.getItem(STORAGE_KEYS.BOOSTS),
        AsyncStorage.getItem(STORAGE_KEYS.WEEKLY),
        AsyncStorage.getItem(STORAGE_KEYS.USER_TITLE),
        AsyncStorage.getItem(STORAGE_KEYS.USER_NAME),
        AsyncStorage.getItem(STORAGE_KEYS.USER_AVATAR),
        AsyncStorage.getItem(STORAGE_KEYS.USER_PHOTO),
        AsyncStorage.getItem(STORAGE_KEYS.INVITE_CODE),
      ]);

      const today = getTodayString();
      const parsedTasks: Task[] = storedTasks ? JSON.parse(storedTasks) : DEFAULT_TASKS;
      const parsedApps: BlockedApp[] = storedApps ? JSON.parse(storedApps) : DEFAULT_BLOCKED_APPS;
      const parsedStreak: number = storedStreak ? JSON.parse(storedStreak) : 0;
      const parsedHistory: DayStats[] = storedHistory ? JSON.parse(storedHistory) : [];
      const parsedFriends: Friend[] = storedFriends ? JSON.parse(storedFriends) : [];
      const parsedRewards: ScheduledReward[] = storedRewards
        ? JSON.parse(storedRewards)
        : generateScheduledRewards();
      const parsedTotal: number = storedTotal ? JSON.parse(storedTotal) : 0;
      const parsedBoosts: Boosts = storedBoosts ? JSON.parse(storedBoosts) : DEFAULT_BOOSTS;
      const parsedWeekly: WeeklyCompetition = storedWeekly
        ? JSON.parse(storedWeekly)
        : DEFAULT_WEEKLY;
      const parsedTitle: string = storedTitle ?? "Beginner";
      const parsedUserName: string = storedUserName ?? "Lea";
      const parsedUserAvatar: string = storedUserAvatar ?? "🌸";

      let finalStreak = parsedStreak;
      let finalHistory = parsedHistory;
      let finalTasks = parsedTasks;
      let finalWeekly = parsedWeekly;

      if (lastReset && lastReset !== today) {
        const allDone = parsedTasks.length > 0 && parsedTasks.every((t) => t.completed);
        const dayEntry: DayStats = {
          date: lastReset,
          tasksCompleted: parsedTasks.filter((t) => t.completed).length,
          totalTasks: parsedTasks.length,
          unlocked: allDone,
        };
        finalHistory = [dayEntry, ...parsedHistory].slice(0, 60);
        finalStreak = allDone ? parsedStreak + 1 : 0;
        finalTasks = parsedTasks.map((t) => ({
          ...t,
          completed: false,
          photoUri: undefined,
          completedAt: undefined,
        }));

        // Check weekly competition
        const weekStart = new Date(parsedWeekly.weekStartDate);
        const todayDate = new Date(today);
        const daysSinceWeekStart = Math.floor(
          (todayDate.getTime() - weekStart.getTime()) / (1000 * 60 * 60 * 24),
        );
        if (daysSinceWeekStart >= 7) {
          const maxFriendStreak = parsedFriends.length > 0
            ? Math.max(...parsedFriends.map((f) => f.streak))
            : -1;
          const won = finalStreak > maxFriendStreak;
          finalWeekly = {
            weekStartDate: today,
            pendingReward: won,
            lastWinner: won ? "you" : "friend",
          };
        }

        await Promise.all([
          AsyncStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(finalTasks)),
          AsyncStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(finalStreak)),
          AsyncStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(finalHistory)),
          AsyncStorage.setItem(STORAGE_KEYS.LAST_RESET, today),
          AsyncStorage.setItem(STORAGE_KEYS.WEEKLY, JSON.stringify(finalWeekly)),
        ]);
      } else {
        if (!lastReset) await AsyncStorage.setItem(STORAGE_KEYS.LAST_RESET, today);
        if (!storedRewards)
          await AsyncStorage.setItem(STORAGE_KEYS.SCHEDULED_REWARDS, JSON.stringify(parsedRewards));
      }

      // Unlock themes based on THEME_UNLOCK_DAYS
      const themeUnlocks: ThemeName[] = ["default", "floral", "forest"];
      for (const [theme, days] of Object.entries(THEME_UNLOCK_DAYS) as [ThemeName, number][]) {
        if (!themeUnlocks.includes(theme) && finalStreak >= days) themeUnlocks.push(theme);
      }

      // Auto-gift seasonal themes based on current date
      const now = new Date();
      const month = now.getMonth(); // 0=Jan, 11=Dec
      const day = now.getDate();
      // Christmas: December
      if (month === 11 && !themeUnlocks.includes("christmas")) themeUnlocks.push("christmas");
      // Easter: late March or April
      if ((month === 2 && day >= 20) || month === 3) {
        if (!themeUnlocks.includes("fruit")) themeUnlocks.push("fruit");
      }
      // Summer: June–August
      if (month >= 5 && month <= 7 && !themeUnlocks.includes("summer")) themeUnlocks.push("summer");
      // Autumn: September–October
      if (month >= 8 && month <= 9 && !themeUnlocks.includes("autumn")) themeUnlocks.push("autumn");

      setUnlockedThemes(themeUnlocks);

      const parsedUserPhoto: string | null = storedUserPhoto ?? null;
      let parsedInviteCode: string = storedInviteCode ?? "";
      if (!parsedInviteCode) {
        parsedInviteCode = generateInviteCode();
        await AsyncStorage.setItem(STORAGE_KEYS.INVITE_CODE, parsedInviteCode);
      }

      setTasks(finalTasks);
      setBlockedApps(parsedApps);
      setStreak(finalStreak);
      setHistory(finalHistory);
      setFriends(parsedFriends);
      setScheduledRewards(parsedRewards);
      setTotalTasksEver(parsedTotal);
      setBoosts(parsedBoosts);
      setWeeklyCompetition(finalWeekly);
      setUserTitle(parsedTitle);
      setUserName(parsedUserName);
      setUserAvatar(parsedUserAvatar);
      setUserPhoto(parsedUserPhoto);
      setInviteCode(parsedInviteCode);

      checkForNewRewards(finalStreak, parsedRewards);
    } catch (_e) {
      setTasks(DEFAULT_TASKS);
      setBlockedApps(DEFAULT_BLOCKED_APPS);
    } finally {
      setIsLoaded(true);
    }
  };

  const saveTasks = useCallback(async (newTasks: Task[]) => {
    setTasks(newTasks);
    await AsyncStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(newTasks));
  }, []);

  const saveBlockedApps = useCallback(async (newApps: BlockedApp[]) => {
    setBlockedApps(newApps);
    await AsyncStorage.setItem(STORAGE_KEYS.BLOCKED_APPS, JSON.stringify(newApps));
  }, []);

  const addTask = useCallback(
    (title: string, requiresPhoto: boolean, icon?: string) => {
      const autoIcon = icon ?? getTaskIcon(title).icon;
      const newTask: Task = {
        id: generateId(),
        title,
        requiresPhoto: true,
        completed: false,
        createdAt: new Date().toISOString(),
        icon: autoIcon,
        colorIndex: tasks.length % 8,
      };
      saveTasks([...tasks, newTask]);
    },
    [tasks, saveTasks],
  );

  const removeTask = useCallback(
    (id: string) => saveTasks(tasks.filter((t) => t.id !== id)),
    [tasks, saveTasks],
  );

  const completeTask = useCallback(
    async (id: string, photoUri?: string) => {
      const updated = tasks.map((t) =>
        t.id === id
          ? { ...t, completed: true, photoUri, completedAt: new Date().toISOString() }
          : t,
      );
      await saveTasks(updated);
      const newTotal = totalTasksEver + 1;
      setTotalTasksEver(newTotal);
      await AsyncStorage.setItem(STORAGE_KEYS.TOTAL_TASKS, JSON.stringify(newTotal));
    },
    [tasks, saveTasks, totalTasksEver],
  );

  const uncompleteTask = useCallback(
    (id: string) => {
      const updated = tasks.map((t) =>
        t.id === id
          ? { ...t, completed: false, photoUri: undefined, completedAt: undefined }
          : t,
      );
      saveTasks(updated);
    },
    [tasks, saveTasks],
  );

  const addBlockedApp = useCallback(
    (app: Omit<BlockedApp, "id">) => {
      saveBlockedApps([...blockedApps, { id: generateId(), ...app }]);
    },
    [blockedApps, saveBlockedApps],
  );

  const removeBlockedApp = useCallback(
    (id: string) => saveBlockedApps(blockedApps.filter((a) => a.id !== id)),
    [blockedApps, saveBlockedApps],
  );

  const addFriend = useCallback(
    async (name: string, friendStreak: number) => {
      const avatars = ["😎", "🦊", "🐼", "🐨", "🦁", "🐯", "🦉", "🐸"];
      const newFriend: Friend = {
        id: generateId(),
        name,
        streak: friendStreak,
        avatar: avatars[Math.floor(Math.random() * avatars.length)],
      };
      const updated = [...friends, newFriend];
      setFriends(updated);
      await AsyncStorage.setItem(STORAGE_KEYS.FRIENDS, JSON.stringify(updated));
    },
    [friends],
  );

  const removeFriend = useCallback(
    async (id: string) => {
      const updated = friends.filter((f) => f.id !== id);
      setFriends(updated);
      await AsyncStorage.setItem(STORAGE_KEYS.FRIENDS, JSON.stringify(updated));
    },
    [friends],
  );

  const dismissReward = useCallback(() => setNewReward(null), []);

  const claimReward = useCallback(
    async (day: number) => {
      const reward = scheduledRewards.find((r) => r.day === day);
      if (!reward || reward.claimed) return;

      const { newBoosts, newTitle } = applyRewardKind(
        reward.kind,
        boosts,
        unlockedThemes,
        setUnlockedThemes,
      );

      const updatedRewards = scheduledRewards.map((r) =>
        r.day === day ? { ...r, claimed: true } : r,
      );

      setBoosts(newBoosts);
      setScheduledRewards(updatedRewards);
      if (newTitle) {
        setUserTitle(newTitle);
        await AsyncStorage.setItem(STORAGE_KEYS.USER_TITLE, newTitle);
      }

      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.BOOSTS, JSON.stringify(newBoosts)),
        AsyncStorage.setItem(STORAGE_KEYS.SCHEDULED_REWARDS, JSON.stringify(updatedRewards)),
      ]);

      setNewReward(null);

      // Check for next reward
      const remaining = updatedRewards.filter((r) => !r.claimed && !r.revealed);
      const nextEligible = remaining.find((r) => streak >= r.day);
      if (nextEligible) {
        const withNext = updatedRewards.map((r) =>
          r.day === nextEligible.day ? { ...r, revealed: true } : r,
        );
        setScheduledRewards(withNext);
        setTimeout(() => setNewReward(nextEligible), 500);
        await AsyncStorage.setItem(STORAGE_KEYS.SCHEDULED_REWARDS, JSON.stringify(withNext));
      }
    },
    [scheduledRewards, boosts, unlockedThemes, setUnlockedThemes, streak],
  );

  const useBoost = useCallback(
    async (type: BoostType) => {
      if (boosts[type] <= 0) return;
      const newBoosts = { ...boosts, [type]: boosts[type] - 1 };
      setBoosts(newBoosts);
      await AsyncStorage.setItem(STORAGE_KEYS.BOOSTS, JSON.stringify(newBoosts));
    },
    [boosts],
  );

  const updateUserName = useCallback(async (name: string) => {
    const trimmed = name.trim() || "Lea";
    setUserName(trimmed);
    await AsyncStorage.setItem(STORAGE_KEYS.USER_NAME, trimmed);
  }, []);

  const updateUserAvatar = useCallback(async (avatar: string) => {
    setUserAvatar(avatar);
    await AsyncStorage.setItem(STORAGE_KEYS.USER_AVATAR, avatar);
  }, []);

  const updateUserPhoto = useCallback(async (uri: string | null) => {
    setUserPhoto(uri);
    if (uri) {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_PHOTO, uri);
    } else {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER_PHOTO);
    }
  }, []);

  const claimWeeklyReward = useCallback(async () => {
    const boostTypes: BoostType[] = ["task_skip", "streak_shield", "extra_time", "second_chance"];
    const randomBoost = boostTypes[Math.floor(Math.random() * boostTypes.length)];
    const newBoosts = { ...boosts, [randomBoost]: boosts[randomBoost] + 1 };
    const newWeekly = { ...weeklyCompetition, pendingReward: false };
    setBoosts(newBoosts);
    setWeeklyCompetition(newWeekly);
    await Promise.all([
      AsyncStorage.setItem(STORAGE_KEYS.BOOSTS, JSON.stringify(newBoosts)),
      AsyncStorage.setItem(STORAGE_KEYS.WEEKLY, JSON.stringify(newWeekly)),
    ]);
  }, [boosts, weeklyCompetition]);

  const allTasksCompleted = tasks.length > 0 && tasks.every((t) => t.completed);

  if (!isLoaded) return null;

  return (
    <AppContext.Provider
      value={{
        tasks,
        blockedApps,
        streak,
        history,
        friends,
        scheduledRewards,
        newReward,
        userTitle,
        userName,
        userAvatar,
        userPhoto,
        inviteCode,
        allTasksCompleted,
        totalTasksEver,
        boosts,
        weeklyCompetition,
        addTask,
        removeTask,
        completeTask,
        uncompleteTask,
        addBlockedApp,
        removeBlockedApp,
        addFriend,
        removeFriend,
        dismissReward,
        claimReward,
        useBoost,
        claimWeeklyReward,
        updateUserName,
        updateUserAvatar,
        updateUserPhoto,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}
