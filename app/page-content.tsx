'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import { defaultOptions } from '@/lib/mock-data';
import type { Option } from '@/lib/types';
import { OptionsDisplay } from '@/components/options-display';
import { ChatPanel } from '@/components/chat-panel';

function parseOptions(optionsParam: string | null): Option[] {
  if (!optionsParam) return defaultOptions;
  try {
    const decoded = decodeURIComponent(atob(optionsParam));
    const parsed = JSON.parse(decoded);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Basic validation can be improved with Zod
      return parsed;
    }
    return defaultOptions;
  } catch (e) {
    console.error('Failed to parse options from URL, using default.', e);
    return defaultOptions;
  }
}

export function PageContent() {
  const searchParams = useSearchParams();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const options = useMemo(() => {
    if (!isClient) {
      return [];
    }
    const optionsParam = searchParams.get('options');
    return parseOptions(optionsParam);
  }, [isClient, searchParams]);
  
  if (!isClient) {
    return null;
  }

  return (
    <div className="animate-in fade-in-0 duration-1000">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Welcome to NatureStay</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Here are the unique experiences available during your stay. Tell us what you're in the mood for, and we'll craft the perfect itinerary for you.
        </p>
      </div>
      <OptionsDisplay options={options} />
      <ChatPanel availableOptions={options} />
    </div>
  );
}
