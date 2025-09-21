import type { ReactNode } from 'react';

export type OptionCategory = 'dining' | 'attraction' | 'event';

export type Option = {
  id: string;
  category: OptionCategory;
  name: string;
  description: string;
  imageId: string;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: ReactNode;
  isLoading?: boolean;
};

export type TripPlan = {
  planName: string;
  description: string;
  activities: {
    time: string;
    activity: string;
    details?: string;
  }[];
};
