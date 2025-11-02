"use client";

import { useState, useEffect, useCallback } from 'react';

const BOOKMARKS_KEY = 'pocketScholar_bookmarks';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(BOOKMARKS_KEY);
      if (item) {
        setBookmarks(JSON.parse(item));
      }
    } catch (error) {
      console.warn(`Error reading localStorage key “${BOOKMARKS_KEY}”:`, error);
    }
  }, []);

  const updateLocalStorage = (newBookmarks: string[]) => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(newBookmarks));
      setBookmarks(newBookmarks);
    } catch (error) {
      console.warn(`Error setting localStorage key “${BOOKMARKS_KEY}”:`, error);
    }
  };

  const addBookmark = useCallback((topic: string) => {
    updateLocalStorage([...bookmarks, topic]);
  }, [bookmarks]);

  const removeBookmark = useCallback((topic: string) => {
    updateLocalStorage(bookmarks.filter((b) => b !== topic));
  }, [bookmarks]);

  const isBookmarked = useCallback((topic: string) => {
    return bookmarks.includes(topic);
  }, [bookmarks]);

  return { bookmarks, addBookmark, removeBookmark, isBookmarked };
}
