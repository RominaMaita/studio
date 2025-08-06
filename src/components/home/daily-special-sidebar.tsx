'use client';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { dailySpecialRecommendation } from '@/ai/flows/daily-special-recommendation';
import { getDailySpecials, Product } from '@/lib/data';
import { LoaderCircle, Menu, WandSparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface Recommendation {
  name: string;
  reason: string;
}

export default function DailySpecialSidebar() {
  const [recommendation, setRecommendation] = useState<Recommendation | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const getDayOfWeek = () => {
    return new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(
      new Date()
    );
  };

  const handleGetRecommendation = async () => {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const dayOfWeek = getDayOfWeek();
      const specials = getDailySpecials();
      const result = await dailySpecialRecommendation({
        dayOfWeek: dayOfWeek,
        specials: specials.map(s => ({...s, day: s.day || ''})),
      });
      setRecommendation(result.recommendation);
    } catch (error) {
      console.error('Failed to get daily recommendation:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description:
          'No se pudo obtener la recomendación. Por favor, inténtalo de nuevo.',
      });
      setIsOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      handleGetRecommendation();
    }
  }, [isOpen]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Abrir recomendaciones del día</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-headline text-2xl">
            <WandSparkles className="h-6 w-6 text-primary" />
            <span>Sugerencia del Día</span>
          </SheetTitle>
          <SheetDescription>
            Nuestra IA tiene una recomendación especial para ti hoy,{' '}
            {getDayOfWeek()}.
          </SheetDescription>
        </SheetHeader>
        <div className="py-8">
          {isLoading && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <LoaderCircle className="h-5 w-5 animate-spin" />
              <span>Buscando una delicia...</span>
            </div>
          )}
          {recommendation && (
            <div className="space-y-4 rounded-lg border bg-secondary/50 p-4 text-center">
              <h3 className="font-headline text-2xl text-primary">
                {recommendation.name}
              </h3>
              <p className="text-sm text-muted-foreground italic">
                "{recommendation.reason}"
              </p>
            </div>
          )}
        </div>
        <Button
          variant="outline"
          className="w-full"
          onClick={handleGetRecommendation}
          disabled={isLoading}
        >
          {isLoading ? 'Pensando...' : 'Sugerir de nuevo'}
        </Button>
      </SheetContent>
    </Sheet>
  );
}
