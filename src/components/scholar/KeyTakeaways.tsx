import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

interface KeyTakeawaysProps {
  takeaways: string[];
}

export function KeyTakeaways({ takeaways }: KeyTakeawaysProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-headline font-bold text-primary">Key Takeaways</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {takeaways.map((takeaway, index) => (
          <Card key={index} className="bg-secondary/50">
            <CardContent className="p-4 flex items-start gap-4">
              <CheckCircle2 className="h-6 w-6 text-accent mt-1 shrink-0" />
              <p className="flex-1 text-foreground/90">{takeaway}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
