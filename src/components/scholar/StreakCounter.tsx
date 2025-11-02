'use client';

import { Flame } from 'lucide-react';
import { useStreak } from '@/hooks/useStreak';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function StreakCounter() {
  const { streak } = useStreak();

  if (streak === 0) {
    return null;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-1 text-accent font-semibold">
            <span>{streak}</span>
            <Flame className="h-5 w-5" />
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{streak}-day learning streak! Keep it up!</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
