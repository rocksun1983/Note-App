import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

export type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

type TaskState = {
  tasks: Task[];
  loadTasks: () => Promise<void>;
  addTask: (task: Task) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  updateTask: (task: Task) => Promise<void>;
};

export const useTasksStore = create<TaskState>((set, get) => ({
  tasks: [],

  loadTasks: async () => {
    const data = await AsyncStorage.getItem("tasks");
    if (data) set({ tasks: JSON.parse(data) });
  },

  addTask: async (task) => {
    const updated = [task, ...get().tasks];
    set({ tasks: updated });
    await AsyncStorage.setItem("tasks", JSON.stringify(updated));
  },

  toggleTask: async (id) => {
    const updated = get().tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    set({ tasks: updated });
    await AsyncStorage.setItem("tasks", JSON.stringify(updated));
  },

  updateTask: async (task) => {
    const updated = get().tasks.map(t =>
      t.id === task.id ? task : t
    );
    set({ tasks: updated });
    await AsyncStorage.setItem("tasks", JSON.stringify(updated));
  },
}));