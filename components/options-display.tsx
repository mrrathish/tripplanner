import type { Option } from '@/lib/types';
import { OptionCard } from './option-card';

interface OptionsDisplayProps {
  options: Option[];
}

export function OptionsDisplay({ options }: OptionsDisplayProps) {
  return (
    <section id="options" className="mb-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {options.map((option, index) => (
          <OptionCard key={option.id} option={option} />
        ))}
      </div>
    </section>
  );
}
