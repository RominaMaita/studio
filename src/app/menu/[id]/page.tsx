import PageHeader from "@/components/common/page-header";
import ProductDetailsInteractive from "@/components/menu/product-details-interactive";
import { getProductById } from "@/lib/data";
import Image from "next/image";
import { notFound } from "next/navigation";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <PageHeader title={product.name} backHref="/menu" />
      <div className="relative h-64 w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          data-ai-hint="coffee food"
        />
      </div>
      <div className="p-6 space-y-6">
        <div>
          <h2 className="font-headline text-3xl mb-2">{product.name}</h2>
          <p className="text-muted-foreground">{product.description}</p>
          <p className="text-2xl font-bold mt-4 text-primary">${product.price.toFixed(2)}</p>
        </div>

        {product.ingredients && (
          <div>
            <h3 className="font-headline text-xl mb-2">Ingredientes</h3>
            <ul className="list-disc list-inside text-muted-foreground">
              {product.ingredients.map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
          </div>
        )}
        
        <ProductDetailsInteractive product={product} />
      </div>
    </div>
  );
}
