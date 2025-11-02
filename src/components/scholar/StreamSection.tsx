'use client';

import { useBookmarks } from '@/hooks/useBookmarks';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookMarked, Rss, Loader2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { suggestNextTopics } from '@/ai/flows/suggest-next-topics';
import { useEffect, useState, useCallback } from 'react';
import { Separator } from '../ui/separator';

export function StreamSection() {
  const { bookmarks } = useBookmarks();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const generateSuggestions = useCallback(async () => {
    if (bookmarks.length > 0) {
      setIsLoading(true);
      // Pick a random bookmarked topic as a seed
      const seedTopic = bookmarks[Math.floor(Math.random() * bookmarks.length)];
      try {
        const result = await suggestNextTopics({
          topic: seedTopic,
          numSuggestions: 5,
        });
        // Filter out topics that are already bookmarked
        const filteredSuggestions = result.suggestions.filter(
          (s) => !bookmarks.includes(s)
        );
        setSuggestions(filteredSuggestions.slice(0, 3)); // Show up to 3
      } catch (error) {
        console.error('Failed to generate suggestions:', error);
        setSuggestions([]);
      }
      setIsLoading(false);
    } else {
        setIsLoading(false);
        setSuggestions([]);
    }
  }, [bookmarks]);

  useEffect(() => {
    generateSuggestions();
  }, [generateSuggestions]);

  if (bookmarks.length === 0) {
    return null; // Don't show the stream if there are no bookmarks
  }

  return (
    <div className="max-w-2xl mx-auto">
        <Separator className="my-12" />
        <div className="space-y-6">
            <header className="space-y-2 text-center">
            <h2 className="text-3xl font-bold font-headline">Scholar Stream</h2>
            <p className="text-muted-foreground">
                A personalized feed of lessons based on your bookmarks.
            </p>
            </header>

            {isLoading ? (
            <Card className="text-center py-12">
                <CardContent>
                <Loader2 className="h-10 w-10 text-accent animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground">Generating your stream...</p>
                </CardContent>
            </Card>
            ) : suggestions.length > 0 ? (
            <div className="space-y-4">
                <CardHeader className="p-0 mb-4 text-center">
                    <CardTitle className="text-xl font-headline">Topics for You</CardTitle>
                </CardHeader>
                {suggestions.map((topic) => (
                <Card key={topic} className="hover:bg-secondary/50 transition-colors">
                    <CardContent className="p-4">
                        <Link
                            href={`/learn/${encodeURIComponent(topic)}`}
                            className="font-medium hover:text-primary transition-colors flex-1 mr-4 flex justify-between items-center"
                        >
                            <span>{topic}</span>
                            <ArrowRight className="h-5 w-5 text-muted-foreground" />
                        </Link>
                    </CardContent>
                </Card>
                ))}
                <div className="text-center pt-4">
                    <Button variant="outline" onClick={generateSuggestions}>
                        <Rss className="mr-2 h-4 w-4"/>
                        Refresh Suggestions
                    </Button>
                </div>
            </div>
            ) : (
            <Card className="text-center py-12">
                <CardHeader>
                <div className="mx-auto bg-secondary rounded-full p-4 w-fit">
                    <BookMarked className="h-10 w-10 text-muted-foreground" />
                </div>
                <CardTitle>Your Stream is Ready to Go</CardTitle>
                </CardHeader>
                <CardContent>
                <p className="text-muted-foreground">
                    Just refresh to generate some suggestions.
                </p>
                <Button onClick={generateSuggestions} className="mt-4">
                    <Rss className="mr-2 h-4 w-4"/>
                    Generate Suggestions
                </Button>
                </CardContent>
            </Card>
            )}
        </div>
    </div>
  );
}
