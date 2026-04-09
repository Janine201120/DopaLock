import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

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

type AppContextType = {
  tasks: Task[];
  blockedApps: BlockedApp[];
  streak: number;
  history: DayStats[];
  allTasksCompleted: boolean;
  addTask: (title: string, requiresPhoto: boolean) => void;
  removeTask: (id: string) => void;
  completeTask: (id: string, photoUri?: string) => void;
  uncompleteTask: (id: string) => void;
  addBlockedApp: (app: Omit<BlockedApp, "id">) => void;
  removeBlockedApp: (id: string) => void;
  resetDailyTasks: () => void;
};

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEYS = {
  TASKS: "@focuslock:tasks",
  BLOCKED_APPS: "@focuslock:blocked_apps",
  STREAK: "@focuslock:streak",
  HISTORY: "@focuslock:history",
  LAST_RESET: "@focuslock:last_reset",
};

const DEFAULT_BLOCKED_APPS: BlockedApp[] = [
  { id: "1", name: "Instagram", icon: "instagram", color: "#E1306C" },
  { id: "2", name: "TikTok", icon: "music", color: "#000000" },
  { id: "3", name: "Twitter", icon: "twitter", color: "#1DA1F2" },
  { id: "4", name: "YouTube", icon: "youtube", color: "#FF0000" },
  { id: "5", name: "Reddit", icon: "globe", color: "#FF4500" },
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

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [blockedApps, setBlockedApps] = useState<BlockedApp[]>([]);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState<DayStats[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [storedTasks, storedApps, storedStreak, storedHistory, lastReset] =
        await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.TASKS),
          AsyncStorage.getItem(STORAGE_KEYS.BLOCKED_APPS),
          AsyncStorage.getItem(STORAGE_KEYS.STREAK),
          AsyncStorage.getItem(STORAGE_KEYS.HISTORY),
          AsyncStorage.getItem(STORAGE_KEYS.LAST_RESET),
        ]);

      const today = getTodayString();
      const parsedTasks: Task[] = storedTasks
        ? JSON.parse(storedTasks)
        : DEFAULT_TASKS;
      const parsedApps: BlockedApp[] = storedApps
        ? JSON.parse(storedApps)
        : DEFAULT_BLOCKED_APPS;
      const parsedStreak: number = storedStreak ? JSON.parse(storedStreak) : 0;
      const parsedHistory: DayStats[] = storedHistory
        ? JSON.parse(storedHistory)
        : [];

      if (lastReset && lastReset !== today) {
        const yesterdayTasks = parsedTasks;
        const allDone =
          yesterdayTasks.length > 0 &&
          yesterdayTasks.every((t) => t.completed);
        const dayEntry: DayStats = {
          date: lastReset,
          tasksCompleted: yesterdayTasks.filter((t) => t.completed).length,
          totalTasks: yesterdayTasks.length,
          unlocked: allDone,
        };

        const newHistory = [dayEntry, ...parsedHistory].slice(0, 30);
        const newStreak = allDone ? parsedStreak + 1 : 0;

        const resetTasks = parsedTasks.map((t) => ({
          ...t,
          completed: false,
          photoUri: undefined,
          completedAt: undefined,
        }));

        setTasks(resetTasks);
        setStreak(newStreak);
        setHistory(newHistory);

        await Promise.all([
          AsyncStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(resetTasks)),
          AsyncStorage.setItem(
            STORAGE_KEYS.STREAK,
            JSON.stringify(newStreak),
          ),
          AsyncStorage.setItem(
            STORAGE_KEYS.HISTORY,
            JSON.stringify(newHistory),
          ),
          AsyncStorage.setItem(STORAGE_KEYS.LAST_RESET, today),
        ]);
      } else {
        setTasks(parsedTasks);
        setStreak(parsedStreak);
        setHistory(parsedHistory);
        if (!lastReset) {
          await AsyncStorage.setItem(STORAGE_KEYS.LAST_RESET, today);
        }
      }

      setBlockedApps(parsedApps);
    } catch (e) {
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
    await AsyncStorage.setItem(
      STORAGE_KEYS.BLOCKED_APPS,
      JSON.stringify(newApps),
    );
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
    (id: string) => {
      saveTasks(tasks.filter((t) => t.id !== id));
    },
    [tasks, saveTasks],
  );

  const completeTask = useCallback(
    (id: string, photoUri?: string) => {
      const updated = tasks.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: true,
              photoUri,
              completedAt: new Date().toISOString(),
            }
          : t,
      );
      saveTasks(updated);
    },
    [tasks, saveTasks],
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
      const newApp: BlockedApp = { id: generateId(), ...app };
      saveBlockedApps([...blockedApps, newApp]);
    },
    [blockedApps, saveBlockedApps],
  );

  const removeBlockedApp = useCallback(
    (id: string) => {
      saveBlockedApps(blockedApps.filter((a) => a.id !== id));
    },
    [blockedApps, saveBlockedApps],
  );

  const resetDailyTasks = useCallback(() => {
    const reset = tasks.map((t) => ({
      ...t,
      completed: false,
      photoUri: undefined,
      completedAt: undefined,
    }));
    saveTasks(reset);
  }, [tasks, saveTasks]);

  const allTasksCompleted =
    tasks.length > 0 && tasks.every((t) => t.completed);

  if (!isLoaded) return null;

  return (
    <AppContext.Provider
      value={{
        tasks,
        blockedApps,
        streak,
        history,
        allTasksCompleted,
        addTask,
        removeTask,
        completeTask,
        uncompleteTask,
        addBlockedApp,
        removeBlockedApp,
        resetDailyTasks,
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
