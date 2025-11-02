import { Card, CardContent } from '@/components/ui/card';
import { Link2 } from 'lucide-react';
import Link from 'next/link';

interface ReferencesSectionProps {
  references: {
    title: string;
    url: string;
  }[];
}

export function ReferencesSection({ references }: ReferencesSectionProps) {
  if (!references || references.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-headline font-bold text-primary">Further Reading</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {references.map((ref, index) => (
          <Card key={index} className="bg-secondary/50 hover:bg-secondary/80 transition-colors">
            <CardContent className="p-4">
              <Link href={ref.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                <Link2 className="h-5 w-5 text-accent mt-1 shrink-0" />
                <div className="flex-1">
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">{ref.title}</p>
                  <p className="text-sm text-muted-foreground truncate group-hover:text-primary/80">{ref.url}</p>
                </div>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
