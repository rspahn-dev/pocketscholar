import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface NextTopicsProps {
  suggestions: string[];
}

export function NextTopics({ suggestions }: NextTopicsProps) {
  if (!suggestions || suggestions.length === 0) {
    return null;
  }
  return (
    <div className="space-y-6 text-center">
      <h2 className="text-2xl font-headline font-bold text-primary">Explore Next</h2>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {suggestions.map((topic, index) => (
          <Button key={index} asChild variant="outline">
            <Link href={`/learn/${encodeURIComponent(topic)}`}>
              {topic}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
