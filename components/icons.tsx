import { Utensils, Mountain, Calendar, Leaf, Bot, User } from 'lucide-react';
import type { OptionCategory } from '@/lib/types';

export const categoryIcons: Record<OptionCategory, React.ComponentType<{ className?: string }>> = {
  dining: Utensils,
  attraction: Mountain,
  event: Calendar,
};

export { Utensils, Mountain, Calendar, Leaf, Bot, User };
