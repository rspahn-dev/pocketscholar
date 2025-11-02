'use client';

import { Bookmark } from 'lucide-react';
import { useBookmarks } from '@/hooks/useBookmarks';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface BookmarkButtonProps {
  topic: string;
}

export function BookmarkButton({ topic }: BookmarkButtonProps) {
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(topic);

  const handleToggle = () => {
    if (bookmarked) {
      removeBookmark(topic);
    } else {
      addBookmark(topic);
    }
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button onClick={handleToggle} variant="ghost" size="icon">
            <Bookmark
              className={`h-6 w-6 text-accent transition-all ${
                bookmarked ? 'fill-accent' : 'fill-transparent'
              }`}
            />
            <span className="sr-only">{bookmarked ? 'Remove Bookmark' : 'Add Bookmark'}</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{bookmarked ? 'Remove from Bookmarks' : 'Save Lesson'}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
