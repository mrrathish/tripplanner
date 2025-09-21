import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Option } from '@/lib/types';
import { categoryIcons } from './icons';

interface OptionCardProps {
  option: Option;
}

export function OptionCard({ option }: OptionCardProps) {
  const imageData = PlaceHolderImages.find((img) => img.id === option.imageId);
  const Icon = categoryIcons[option.category];

  return (
    <Card className="overflow-hidden h-full flex flex-col transition-transform transform hover:-translate-y-1 hover:shadow-xl animate-in fade-in-0 zoom-in-95 duration-300">
      <CardHeader className="relative h-48 w-full p-0">
        {imageData ? (
          <Image
            src={imageData.imageUrl}
            alt={option.name}
            data-ai-hint={imageData.imageHint}
            fill
            className="object-cover"
          />
        ) : (
          <div className="bg-muted h-full w-full" />
        )}
      </CardHeader>
      <CardContent className="p-4 flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-2">
          <Icon className="w-5 h-5 text-primary" />
          <CardTitle className="text-lg font-headline font-bold">{option.name}</CardTitle>
        </div>
        <p className="text-muted-foreground text-sm flex-1">{option.description}</p>
      </CardContent>
    </Card>
  );
}
