'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { RefreshCw } from 'lucide-react';
import { marked } from 'marked';

interface FlashcardProps {
  question: string;
  answer: string;
}

export function Flashcard({ question, answer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const questionHtml = marked.parse(question);
  const answerHtml = marked.parse(answer);

  return (
    <>
      <style jsx>{`
        .flashcard-container {
          perspective: 1000px;
        }
        .flashcard {
          transform-style: preserve-3d;
          transition: transform 0.6s;
        }
        .flashcard-flipped {
          transform: rotateY(180deg);
        }
        .flashcard-front,
        .flashcard-back {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .flashcard-back {
          transform: rotateY(180deg);
        }
      `}</style>
      <div
        className="flashcard-container cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
        role="button"
        aria-pressed={isFlipped}
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsFlipped(!isFlipped)}
      >
        <div className={cn('flashcard relative w-full h-full', { 'flashcard-flipped': isFlipped })}>
          <div className="flashcard-front absolute w-full h-full">
            <Card className="flex flex-col items-center justify-center text-center w-full h-full p-6 bg-card border-2 shadow-lg transition-shadow group-hover:shadow-xl">
              <CardContent className="flex-1 flex flex-col items-center justify-center">
                <p className="text-sm text-muted-foreground mb-2">Question</p>
                <div
                  className="text-lg font-semibold prose dark:prose-invert"
                  dangerouslySetInnerHTML={{ __html: questionHtml as string }}
                />
              </CardContent>
              <div className="flex items-center text-xs text-muted-foreground">
                <RefreshCw className="w-3 h-3 mr-1" />
                Click to flip
              </div>
            </Card>
          </div>
          <div className="flashcard-back absolute w-full h-full">
            <Card className="flex flex-col items-center justify-center text-center w-full h-full p-6 bg-secondary border-2 shadow-lg transition-shadow group-hover:shadow-xl">
              <CardContent className="flex-1 flex flex-col items-center justify-center">
                <p className="text-sm text-muted-foreground mb-2">Answer</p>
                <div
                  className="text-lg font-medium prose dark:prose-invert"
                  dangerouslySetInnerHTML={{ __html: answerHtml as string }}
                />
              </CardContent>
              <div className="flex items-center text-xs text-muted-foreground">
                <RefreshCw className="w-3 h-3 mr-1" />
                Click to flip
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
