'use client';

import { LearningTree } from '@/components/scholar/LearningTree';

export default function LearningPathPage() {
  return (
    <div className="container py-8 md:py-12 flex-1 flex flex-col">
        <header className="space-y-2 mb-8">
            <h1 className="text-4xl font-bold font-headline">My Learning Path</h1>
            <p className="text-muted-foreground">
                A visualization of your learning journey based on your bookmarked topics.
            </p>
        </header>
        <div className="flex-1 rounded-lg border bg-card text-card-foreground shadow-sm min-h-[600px]">
            <LearningTree />
        </div>
    </div>
  );
}
