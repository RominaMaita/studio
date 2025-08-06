"use client";

import { Product } from "@/lib/data";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Heart } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface ProductDetailsInteractiveProps {
  product: Product;
}

export default function ProductDetailsInteractive({ product }: ProductDetailsInteractiveProps) {
  // Mock favorite state. In a real app, this would come from user data.
  const [isFavorited, setIsFavorited] = useState(false);
  const { toast } = useToast();

  const handleFavoriteToggle = () => {
    setIsFavorited(!isFavorited);
    toast({
      title: isFavorited ? "Eliminado de favoritos" : "Añadido a favoritos",
      description: `${product.name} ha sido ${isFavorited ? 'eliminado de tus' : 'añadido a tus'} favoritos.`,
    });
  };

  return (
    <div className="space-y-6">
      {product.customization && (
        <div>
          {product.customization.map((custom) => (
            <div key={custom.label} className="mb-4">
              <h3 className="font-headline text-xl mb-2">{custom.label}</h3>
              <RadioGroup defaultValue={custom.options[0]}>
                <div className="flex flex-wrap gap-2">
                  {custom.options.map((option) => (
                    <div key={option}>
                      <RadioGroupItem value={option} id={option} className="sr-only" />
                      <Label
                        htmlFor={option}
                        className="block cursor-pointer rounded-full border px-4 py-2 transition-colors hover:bg-secondary has-[input:checked]:bg-primary has-[input:checked]:text-primary-foreground has-[input:checked]:border-primary"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>
          ))}
        </div>
      )}
      
      <div className="flex gap-4">
        <Button size="lg" className="flex-1">Añadir al pedido</Button>
        <Button size="lg" variant="outline" onClick={handleFavoriteToggle} aria-label="Añadir a favoritos">
          <Heart className={cn("h-6 w-6", isFavorited && "fill-primary text-primary")} />
        </Button>
      </div>
    </div>
  );
}
