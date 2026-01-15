import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

const STORAGE_KEY = "notes";

export type Note = {
  id: string;
  title: string;
  content: string;
  pinned: boolean;
  createdAt: number;
};

type NotesState = {
  notes: Note[];

  loadNotes: () => Promise<void>;


  addNote: (note: Note) => Promise<void>;
  createNote: (data: Pick<Note, "title" | "content">) => Promise<void>;

 
  updateNote: (note: Note) => Promise<void>;

  
  deleteNote: (id: string) => Promise<void>;

  
  togglePin: (id: string) => Promise<void>;
};

export const useNotesStore = create<NotesState>((set, get) => ({
  notes: [],

  
  loadNotes: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (!data) return;

      const parsed: Note[] = JSON.parse(data);
      set({ notes: parsed });
    } catch (e) {
      console.warn("Failed to load notes:", e);
      set({ notes: [] });
    }
  },

  
  addNote: async (note) => {
    const updated = [note, ...get().notes];
    set({ notes: updated });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  
  createNote: async ({ title, content }) => {
    const note: Note = {
      id: Date.now().toString(),
      title,
      content,
      pinned: false,
      createdAt: Date.now(),
    };

    const updated = [note, ...get().notes];
    set({ notes: updated });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  
  updateNote: async (note) => {
    const updated = get().notes.map((n) =>
      n.id === note.id ? note : n
    );
    set({ notes: updated });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  
  deleteNote: async (id) => {
    const updated = get().notes.filter((n) => n.id !== id);
    set({ notes: updated });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

 
  togglePin: async (id) => {
    const updated = get().notes.map((n) =>
      n.id === id ? { ...n, pinned: !n.pinned } : n
    );
    set({ notes: updated });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },
}));