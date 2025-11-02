'use client';

import Link from 'next/link';
import { useBookmarks } from '@/hooks/useBookmarks';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bookmark, Trash2 } from 'lucide-react';

export default function BookmarksPage() {
  const { bookmarks, removeBookmark } = useBookmarks();

  return (
    <div className="container max-w-2xl py-8 md:py-12">
      <div className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold font-headline">My Bookmarks</h1>
          <p className="text-muted-foreground">
            All your saved lessons in one place.
          </p>
        </header>

        {bookmarks.length === 0 ? (
          <Card className="text-center py-12">
            <CardHeader>
              <div className="mx-auto bg-secondary rounded-full p-4 w-fit">
                <Bookmark className="h-10 w-10 text-muted-foreground" />
              </div>
              <CardTitle>No Bookmarks Yet</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Start learning and save lessons to find them here later.
              </p>
              <Button asChild className="mt-4">
                <Link href="/">Explore Topics</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookmarks.map((topic) => (
              <Card key={topic} className="flex items-center justify-between p-4">
                <Link
                  href={`/learn/${encodeURIComponent(topic)}`}
                  className="font-medium hover:text-primary transition-colors flex-1 mr-4"
                >
                  {topic}
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeBookmark(topic)}
                  aria-label={`Remove ${topic} from bookmarks`}
                >
                  <Trash2 className="h-5 w-5 text-muted-foreground hover:text-destructive" />
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
