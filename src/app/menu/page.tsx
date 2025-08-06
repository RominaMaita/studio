import PageHeader from "@/components/common/page-header";
import ProductCard from "@/components/menu/product-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getProducts } from "@/lib/data";

export default function MenuPage() {
  const coffee = getProducts("Coffee");
  const pastries = getProducts("Pastries");

  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Menú" />
      <Tabs defaultValue="coffee" className="flex flex-col flex-grow">
        <div className="px-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="coffee">Cafés</TabsTrigger>
            <TabsTrigger value="pastries">Repostería</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="coffee" className="flex-grow p-4 mt-0">
          <div className="grid grid-cols-2 gap-4">
            {coffee.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="pastries" className="flex-grow p-4 mt-0">
          <div className="grid grid-cols-2 gap-4">
            {pastries.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
