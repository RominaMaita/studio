"use client";

import { personalizedRecommendations } from "@/ai/flows/personalized-recommendations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPastOrderNames, getUser } from "@/lib/data";
import { WandSparkles, LoaderCircle, Heart } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function Recommendations() {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setRecommendations([]);
    try {
      const user = getUser();
      const pastOrders = getPastOrderNames();
      const result = await personalizedRecommendations({
        userId: user.id,
        preferences: user.preferences,
        pastOrders: pastOrders,
      });
      setRecommendations(result.recommendations);
    } catch (error) {
      console.error("Failed to get recommendations:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudieron obtener las recomendaciones. Por favor, inténtalo de nuevo.",
      });
    }
    setIsLoading(false);
  };

  return (
    <section>
      <Card className="bg-secondary/60 border-dashed">
        <CardHeader>
          <div className="flex items-center gap-3">
             <WandSparkles className="w-6 h-6 text-primary" />
             <CardTitle className="font-headline text-2xl">¿No sabes qué pedir?</CardTitle>
          </div>
          <CardDescription>
            Deja que nuestra IA te sugiera algo nuevo basado en tus gustos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {recommendations.length === 0 && !isLoading && (
            <Button onClick={handleGetRecommendations} disabled={isLoading}>
              <WandSparkles className="mr-2 h-4 w-4" />
              Obtener recomendaciones
            </Button>
          )}

          {isLoading && (
            <div className="flex items-center text-muted-foreground">
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              Buscando algo delicioso para ti...
            </div>
          )}

          {recommendations.length > 0 && (
            <div className="space-y-3">
                <h3 className="font-bold">Te podría gustar...</h3>
              <ul className="space-y-2">
                {recommendations.map((rec, index) => (
                  <li key={index} className="flex items-center gap-2 p-2 rounded-md bg-background">
                     <Heart className="w-4 h-4 text-primary/70" /> 
                     <span>{rec}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="sm" onClick={handleGetRecommendations} disabled={isLoading}>
                Probar otra vez
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
