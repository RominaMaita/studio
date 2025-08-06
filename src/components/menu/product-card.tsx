import { Product } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/menu/${product.id}`} className="group">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0">
          <Image
            src={product.image}
            alt={product.name}
            width={200}
            height={200}
            className="w-full h-32 object-cover"
            data-ai-hint="coffee pastry"
          />
        </CardHeader>
        <CardContent className="p-3 flex-grow">
          <CardTitle className="font-headline text-lg leading-tight">{product.name}</CardTitle>
        </CardContent>
        <CardFooter className="p-3 pt-0">
          <p className="font-bold text-primary">${product.price.toFixed(2)}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}
