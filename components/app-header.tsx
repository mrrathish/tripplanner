import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppHeader() {
  return (
    <header className={cn(
      "sticky top-0 z-50 w-full border-b",
      "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    )}>
      <div className="container flex h-14 items-center">
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold font-headline text-foreground">
            NatureStay Planner
          </h1>
        </div>
      </div>
    </header>
  );
}
