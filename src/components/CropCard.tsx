import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Crop } from '@/lib/types';
import { Badge } from './ui/badge';
import { ArrowRight } from 'lucide-react';

interface CropCardProps {
  crop: Crop;
}

export function CropCard({ crop }: CropCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === crop.imageId);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <CardTitle className="truncate">{crop.name}</CardTitle>
        <CardDescription>{crop.farmer}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        {placeholder && (
          <div className="aspect-video relative w-full overflow-hidden rounded-md">
            <Image
              src={placeholder.imageUrl}
              alt={crop.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={placeholder.imageHint}
            />
          </div>
        )}
        <div className="flex items-baseline justify-between">
          <p className="text-2xl font-bold text-primary-foreground bg-primary/80 px-2 py-1 rounded-md">${crop.price.toFixed(2)}</p>
          <Badge variant="outline">per {crop.unit}</Badge>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/marketplace/${crop.id}`}>
            View Details
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
