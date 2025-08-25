// Client-side localStorage utilities for demo persistence

export interface LocalStorageData {
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
  };
  provider?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
  };
  onboarding?: {
    mood: string;
    goal: string;
    preference: string;
  };
  reflections?: Array<{
    id: string;
    gratitude: string;
    challenge: string;
    mood: number;
    date: string;
  }>;
}

export class LocalStorage {
  static get<K extends keyof LocalStorageData>(key: K): LocalStorageData[K] | null {
    try {
      const item = localStorage.getItem(`mindtrack_${key}`);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  }

  static set<K extends keyof LocalStorageData>(key: K, value: LocalStorageData[K]): void {
    try {
      localStorage.setItem(`mindtrack_${key}`, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }

  static remove<K extends keyof LocalStorageData>(key: K): void {
    try {
      localStorage.removeItem(`mindtrack_${key}`);
    } catch (error) {
      console.error('Failed to remove from localStorage:', error);
    }
  }

  static clear(): void {
    try {
      const keys = Object.keys(localStorage).filter(key => key.startsWith('mindtrack_'));
      keys.forEach(key => localStorage.removeItem(key));
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
    }
  }
}
