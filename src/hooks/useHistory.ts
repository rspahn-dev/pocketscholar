'use client';

import { useState, useEffect, useCallback } from 'react';

const HISTORY_KEY = 'pocketScholar_history';

export function useHistory() {
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(HISTORY_KEY);
      if (item) {
        setHistory(JSON.parse(item));
      }
    } catch (error) {
      console.warn(`Error reading localStorage key “${HISTORY_KEY}”:`, error);
    }
  }, []);

  const updateLocalStorage = (newHistory: string[]) => {
    try {
      // Keep only unique topics, preserving insertion order
      const uniqueHistory = Array.from(new Set(newHistory));
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(uniqueHistory));
      setHistory(uniqueHistory);
    } catch (error) {
      console.warn(`Error setting localStorage key “${HISTORY_KEY}”:`, error);
    }
  };

  const addToHistory = useCallback((topic: string) => {
    // Add to the beginning of the list
    updateLocalStorage([topic, ...history]);
  }, [history]);

  const isVisited = useCallback((topic: string) => {
    return history.includes(topic);
  }, [history]);

  return { history, addToHistory, isVisited };
}
