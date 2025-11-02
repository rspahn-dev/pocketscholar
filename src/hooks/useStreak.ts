"use client";

import { useState, useEffect, useCallback } from 'react';

const STREAK_KEY = 'pocketScholar_streak';

interface StreakData {
  count: number;
  lastVisit: string;
}

export function useStreak() {
  const [streak, setStreak] = useState<number>(0);

  const getStreakData = useCallback((): StreakData | null => {
    try {
      const item = window.localStorage.getItem(STREAK_KEY);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.warn(`Error reading localStorage key “${STREAK_KEY}”:`, error);
      return null;
    }
  }, []);

  const setStreakData = useCallback((data: StreakData) => {
    try {
      window.localStorage.setItem(STREAK_KEY, JSON.stringify(data));
      setStreak(data.count);
    } catch (error) {
      console.warn(`Error setting localStorage key “${STREAK_KEY}”:`, error);
    }
  }, []);

  useEffect(() => {
    const data = getStreakData();
    if (data) {
      setStreak(data.count);
    }
  }, [getStreakData]);

  const recordVisit = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    const data = getStreakData();

    if (data) {
      const lastVisitDate = new Date(data.lastVisit);
      const todayDate = new Date(today);
      
      if (data.lastVisit === today) {
        // Already visited today
        return;
      }
      
      const diffTime = todayDate.getTime() - lastVisitDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        // Consecutive day
        setStreakData({ count: data.count + 1, lastVisit: today });
      } else {
        // Broke the streak
        setStreakData({ count: 1, lastVisit: today });
      }
    } else {
      // First visit
      setStreakData({ count: 1, lastVisit: today });
    }
  }, [getStreakData, setStreakData]);

  return { streak, recordVisit };
}
