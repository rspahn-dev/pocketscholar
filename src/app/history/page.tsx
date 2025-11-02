'use client';

import Link from 'next/link';
import { useHistory } from '@/hooks/useHistory';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { History as HistoryIcon } from 'lucide-react';

export default function HistoryPage() {
  const { history } = useHistory();

  return (
    <div className="container max-w-2xl py-8 md:py-12">
      <div className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold font-headline">Lesson History</h1>
          <p className="text-muted-foreground">
            Your recently viewed lessons.
          </p>
        </header>

        {history.length === 0 ? (
          <Card className="text-center py-12">
            <CardHeader>
              <div className="mx-auto bg-secondary rounded-full p-4 w-fit">
                <HistoryIcon className="h-10 w-10 text-muted-foreground" />
              </div>
              <CardTitle>No History Yet</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Start learning and your viewed lessons will appear here.
              </p>
              <Button asChild className="mt-4">
                <Link href="/">Explore Topics</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {history.map((topic) => (
              <Card key={topic} className="flex items-center justify-between p-4">
                <Link
                  href={`/learn/${encodeURIComponent(topic)}`}
                  className="font-medium hover:text-primary transition-colors flex-1 mr-4"
                >
                  {topic}
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
