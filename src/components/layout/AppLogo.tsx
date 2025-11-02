import { BookOpen } from 'lucide-react';
import Link from 'next/link';

export function AppLogo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-headline font-semibold text-primary">
      <BookOpen className="h-6 w-6 text-accent" />
      <span>PocketScholar</span>
    </Link>
  );
}
