import Image from 'next/image';
import { notFound } from 'next/navigation';
import { crops } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, ShoppingCart, User } from 'lucide-react';
import Link from 'next/link';

interface CropDetailPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return crops.map((crop) => ({
    id: crop.id,
  }));
}

export default function CropDetailPage({ params }: CropDetailPageProps) {
  const crop = crops.find((c) => c.id === params.id);

  if (!crop) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === crop.imageId);

  return (
    <div className="space-y-8">
       <div className="flex items-center">
        <Button variant="outline" asChild>
            <Link href="/marketplace">← Back to Marketplace</Link>
        </Button>
      </div>
      <Card className="overflow-hidden shadow-lg">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-video md:aspect-square">
            {placeholder && (
              <Image
                src={placeholder.imageUrl}
                alt={crop.name}
                fill
                className="object-cover"
                data-ai-hint={placeholder.imageHint}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
          </div>
          <div className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-3xl md:text-4xl font-headline">{crop.name}</CardTitle>
              <div className="flex items-center gap-4 text-muted-foreground pt-2">
                  <div className="flex items-center gap-2">
                      <User className="w-4 h-4"/>
                      <span>{crop.farmer}</span>
                  </div>
                   <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4"/>
                      <span>{crop.location}</span>
                  </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <p className="text-muted-foreground">{crop.description}</p>
              
              <div className="flex flex-wrap items-center gap-4">
                 <Badge variant="secondary" className="text-base">{crop.quantity} {crop.unit}s available</Badge>
              </div>

            </CardContent>
            <div className="bg-secondary/30 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-4xl font-bold text-primary-foreground bg-primary/90 px-4 py-2 rounded-lg">${crop.price.toFixed(2)}
                    <span className="text-lg font-normal text-primary-foreground/80"> / {crop.unit}</span>
                </p>
                <Button size="lg" className="w-full sm:w-auto shadow-md">
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Buy Now
                </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
