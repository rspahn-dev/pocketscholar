'use client';

import { useEffect } from 'react';
import { Lesson } from '@/lib/types';
import { useStreak } from '@/hooks/useStreak';
import { Separator } from '@/components/ui/separator';
import { ExplainerSection } from './ExplainerSection';
import { KeyTakeaways } from './KeyTakeaways';
import { FlashcardCarousel } from './FlashcardCarousel';
import { QuizSection } from './QuizSection';
import { NextTopics } from './NextTopics';
import { BookmarkButton } from './BookmarkButton';
import { ReferencesSection } from './ReferencesSection';
import { AskScholarAi } from './AskScholarAi';

interface LessonDisplayProps {
  topic: string;
  lesson: Lesson;
  suggestions: string[];
}

export function LessonDisplay({ topic, lesson, suggestions }: LessonDisplayProps) {
  const { recordVisit } = useStreak();

  useEffect(() => {
    recordVisit();
  }, [recordVisit, topic]);

  return (
    <div className="container max-w-4xl mx-auto py-8 md:py-12">
      <div className="space-y-12">
        <header className="space-y-2">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-accent font-semibold">Lesson</p>
              <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">
                {topic}
              </h1>
            </div>
            <BookmarkButton topic={topic} />
          </div>
        </header>

        <ExplainerSection explainer={lesson.explainer} />
        <Separator />
        <KeyTakeaways takeaways={lesson.keyTakeaways} />
        <Separator />
        <FlashcardCarousel flashcards={lesson.flashcards} />
        <Separator />
        <QuizSection quiz={lesson.quiz} />
        <Separator />
        <ReferencesSection references={lesson.references} />
        <Separator />
        <AskScholarAi topic={topic} />
        <Separator />
        <NextTopics suggestions={suggestions} />
      </div>
    </div>
  );
}
