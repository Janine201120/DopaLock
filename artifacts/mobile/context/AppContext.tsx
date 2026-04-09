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

export type Task = {
  id: string;
  title: string;
  requiresPhoto: boolean;
  completed: boolean;
  photoUri?: string;
  completedAt?: string;
  createdAt: string;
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

export type Reward = {
  id: string;
  title: string;
  description: string;
  streakRequired: number;
  type: "title" | "theme" | "bonus";
  value: string;
  claimed: boolean;
};

const ALL_REWARDS: Reward[] = [
  {
    id: "reward-1",
    title: "Focused",
    description: "3-day streak achieved",
    streakRequired: 3,
    type: "title",
    value: "Focused",
    claimed: false,
  },
  {
    id: "reward-2",
    title: "Floral Theme",
    description: "7-day streak — unlock a beautiful floral style",
    streakRequired: 7,
    type: "theme",
    value: "floral",
    claimed: false,
  },
  {
    id: "reward-3",
    title: "Consistent",
    description: "10-day streak achieved",
    streakRequired: 10,
    type: "title",
    value: "Consistent",
    claimed: false,
  },
  {
    id: "reward-4",
    title: "Minimal Theme",
    description: "14-day streak — unlock a sleek dark style",
    streakRequired: 14,
    type: "theme",
    value: "minimal",
    claimed: false,
  },
  {
    id: "reward-5",
    title: "Discipline Mode",
    description: "21-day streak achieved",
    streakRequired: 21,
    type: "title",
    value: "Discipline Mode",
    claimed: false,
  },
  {
    id: "reward-6",
    title: "Unstoppable",
    description: "30-day streak — you are unstoppable",
    streakRequired: 30,
    type: "title",
    value: "Unstoppable",
    claimed: false,
  },
];

type AppContextType = {
  tasks: Task[];
  blockedApps: BlockedApp[];
  streak: number;
  history: DayStats[];
  friends: Friend[];
  rewards: Reward[];
  newReward: Reward | null;
  userTitle: string;
  allTasksCompleted: boolean;
  totalTasksEver: number;
  addTask: (title: string, requiresPhoto: boolean) => void;
  removeTask: (id: string) => void;
  completeTask: (id: string, photoUri?: string) => void;
  uncompleteTask: (id: string) => void;
  addBlockedApp: (app: Omit<BlockedApp, "id">) => void;
  removeBlockedApp: (id: string) => void;
  addFriend: (name: string, streak: number) => void;
  removeFriend: (id: string) => void;
  dismissReward: () => void;
};

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEYS = {
  TASKS: "@focuslock:tasks",
  BLOCKED_APPS: "@focuslock:blocked_apps",
  STREAK: "@focuslock:streak",
  HISTORY: "@focuslock:history",
  LAST_RESET: "@focuslock:last_reset",
  FRIENDS: "@focuslock:friends",
  REWARDS: "@focuslock:rewards",
  TOTAL_TASKS: "@focuslock:total_tasks",
};

const DEFAULT_BLOCKED_APPS: BlockedApp[] = [
  { id: "1", name: "Instagram", icon: "instagram", color: "#E1306C" },
  { id: "2", name: "TikTok", icon: "music", color: "#000000" },
  { id: "3", name: "Twitter", icon: "twitter", color: "#1DA1F2" },
  { id: "4", name: "YouTube", icon: "youtube", color: "#FF0000" },
];

const DEFAULT_TASKS: Task[] = [
  {
    id: "default-1",
    title: "Make your bed",
    requiresPhoto: false,
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "default-2",
    title: "Exercise for 20 minutes",
    requiresPhoto: true,
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "default-3",
    title: "Prepare a healthy meal",
    requiresPhoto: true,
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}

function getUserTitle(streak: number, rewards: Reward[]): string {
  const titleRewards = rewards
    .filter((r) => r.type === "title" && r.claimed && streak >= r.streakRequired)
    .sort((a, b) => b.streakRequired - a.streakRequired);
  return titleRewards[0]?.value ?? "Beginner";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { setUnlockedThemes, unlockedThemes } = useTheme();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [blockedApps, setBlockedApps] = useState<BlockedApp[]>([]);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState<DayStats[]>([]);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [rewards, setRewards] = useState<Reward[]>(ALL_REWARDS);
  const [newReward, setNewReward] = useState<Reward | null>(null);
  const [totalTasksEver, setTotalTasksEver] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const checkAndUnlockRewards = useCallback(
    (currentStreak: number, currentRewards: Reward[]) => {
      let changed = false;
      const updated = currentRewards.map((r) => {
        if (!r.claimed && currentStreak >= r.streakRequired) {
          changed = true;
          return { ...r, claimed: true };
        }
        return r;
      });

      if (changed) {
        const newlyUnlocked = updated.find(
          (r, i) => r.claimed && !currentRewards[i].claimed,
        );
        if (newlyUnlocked) setNewReward(newlyUnlocked);

        const themeRewards = updated
          .filter((r) => r.type === "theme" && r.claimed)
          .map((r) => r.value as ThemeName);
        const newUnlocked: ThemeName[] = ["default", ...themeRewards];
        setUnlockedThemes(newUnlocked);
        setRewards(updated);
        AsyncStorage.setItem(STORAGE_KEYS.REWARDS, JSON.stringify(updated));
      }
    },
    [setUnlockedThemes],
  );

  const loadData = async () => {
    try {
      const [
        storedTasks,
        storedApps,
        storedStreak,
        storedHistory,
        lastReset,
        storedFriends,
        storedRewards,
        storedTotal,
      ] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.TASKS),
        AsyncStorage.getItem(STORAGE_KEYS.BLOCKED_APPS),
        AsyncStorage.getItem(STORAGE_KEYS.STREAK),
        AsyncStorage.getItem(STORAGE_KEYS.HISTORY),
        AsyncStorage.getItem(STORAGE_KEYS.LAST_RESET),
        AsyncStorage.getItem(STORAGE_KEYS.FRIENDS),
        AsyncStorage.getItem(STORAGE_KEYS.REWARDS),
        AsyncStorage.getItem(STORAGE_KEYS.TOTAL_TASKS),
      ]);

      const today = getTodayString();
      const parsedTasks: Task[] = storedTasks ? JSON.parse(storedTasks) : DEFAULT_TASKS;
      const parsedApps: BlockedApp[] = storedApps ? JSON.parse(storedApps) : DEFAULT_BLOCKED_APPS;
      const parsedStreak: number = storedStreak ? JSON.parse(storedStreak) : 0;
      const parsedHistory: DayStats[] = storedHistory ? JSON.parse(storedHistory) : [];
      const parsedFriends: Friend[] = storedFriends ? JSON.parse(storedFriends) : [];
      const parsedRewards: Reward[] = storedRewards ? JSON.parse(storedRewards) : ALL_REWARDS;
      const parsedTotal: number = storedTotal ? JSON.parse(storedTotal) : 0;

      let finalStreak = parsedStreak;
      let finalHistory = parsedHistory;
      let finalTasks = parsedTasks;

      if (lastReset && lastReset !== today) {
        const allDone = parsedTasks.length > 0 && parsedTasks.every((t) => t.completed);
        const dayEntry: DayStats = {
          date: lastReset,
          tasksCompleted: parsedTasks.filter((t) => t.completed).length,
          totalTasks: parsedTasks.length,
          unlocked: allDone,
        };
        finalHistory = [dayEntry, ...parsedHistory].slice(0, 30);
        finalStreak = allDone ? parsedStreak + 1 : 0;
        finalTasks = parsedTasks.map((t) => ({
          ...t,
          completed: false,
          photoUri: undefined,
          completedAt: undefined,
        }));

        await Promise.all([
          AsyncStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(finalTasks)),
          AsyncStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(finalStreak)),
          AsyncStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(finalHistory)),
          AsyncStorage.setItem(STORAGE_KEYS.LAST_RESET, today),
        ]);

        checkAndUnlockRewards(finalStreak, parsedRewards);
      } else {
        if (!lastReset) await AsyncStorage.setItem(STORAGE_KEYS.LAST_RESET, today);
      }

      setTasks(finalTasks);
      setBlockedApps(parsedApps);
      setStreak(finalStreak);
      setHistory(finalHistory);
      setFriends(parsedFriends);
      setRewards(parsedRewards);
      setTotalTasksEver(parsedTotal);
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
    (title: string, requiresPhoto: boolean) => {
      const newTask: Task = {
        id: generateId(),
        title,
        requiresPhoto,
        completed: false,
        createdAt: new Date().toISOString(),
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

  const allTasksCompleted = tasks.length > 0 && tasks.every((t) => t.completed);
  const userTitle = getUserTitle(streak, rewards);

  if (!isLoaded) return null;

  return (
    <AppContext.Provider
      value={{
        tasks,
        blockedApps,
        streak,
        history,
        friends,
        rewards,
        newReward,
        userTitle,
        allTasksCompleted,
        totalTasksEver,
        addTask,
        removeTask,
        completeTask,
        uncompleteTask,
        addBlockedApp,
        removeBlockedApp,
        addFriend,
        removeFriend,
        dismissReward,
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
