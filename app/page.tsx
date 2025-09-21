import { Suspense } from 'react';
import { AppHeader } from '@/components/app-header';
import { PageContent } from './page-content';
import { Skeleton } from '@/components/ui/skeleton';

function Loading() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Skeleton className="h-8 w-1/4" />
        <Skeleton className="h-6 w-1/2" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
      <div className="mt-8">
        <Skeleton className="h-80" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <Suspense fallback={<Loading />}>
          <PageContent />
        </Suspense>
      </main>
    </div>
  );
}
