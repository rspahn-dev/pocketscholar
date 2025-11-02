import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="container max-w-4xl mx-auto py-8 md:py-12 animate-pulse">
      <div className="space-y-12">
        <header className="space-y-4">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-12 w-3/4" />
        </header>

        <div className="space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-5/6" />
        </div>

        <div className="space-y-6">
          <Skeleton className="h-8 w-1/3" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-24 rounded-lg" />
            <Skeleton className="h-24 rounded-lg" />
            <Skeleton className="h-24 rounded-lg" />
          </div>
        </div>

        <div className="space-y-6">
          <Skeleton className="h-8 w-1/3" />
          <div className="flex justify-center gap-4">
            <Skeleton className="h-64 w-full max-w-sm rounded-lg" />
          </div>
        </div>
        
        <div className="space-y-6">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>

      </div>
    </div>
  );
}
