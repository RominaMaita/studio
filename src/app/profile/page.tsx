import PageHeader from "@/components/common/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getFavoriteProducts, getOrders, getUser } from "@/lib/data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Edit } from "lucide-react";

export default function ProfilePage() {
  const user = getUser();
  const orders = getOrders();
  const favorites = getFavoriteProducts();

  return (
    <div>
      <PageHeader title="Perfil" />
      <div className="p-6">
        <div className="flex items-center gap-4 mb-8">
          <Avatar className="h-20 w-20 border-2 border-primary/50">
            <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="person portrait" />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-headline text-2xl">{user.name}</h2>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
        </div>

        <Button variant="outline" className="w-full mb-8">
            <Edit className="mr-2 h-4 w-4" />
            Gestionar Cuenta
        </Button>

        <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="font-headline text-lg">Historial de Pedidos</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-baseline">
                        <p className="font-bold">Pedido #{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                      </div>
                      <ul className="mt-2">
                        {order.items.map((item, index) => (
                          <li key={index} className="text-sm text-muted-foreground">{item.quantity}x {item.name}</li>
                        ))}
                      </ul>
                      <p className="text-right font-bold mt-2">Total: ${order.total.toFixed(2)}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="font-headline text-lg">Favoritos</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {favorites.length > 0 ? favorites.map((product) => (
                  <Link href={`/menu/${product.id}`} key={product.id} className="flex items-center gap-4 p-2 rounded-md hover:bg-secondary">
                    <Image src={product.image} alt={product.name} width={40} height={40} className="rounded-md object-cover" data-ai-hint="coffee food" />
                    <div>
                        <p className="font-bold">{product.name}</p>
                        <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
                    </div>
                  </Link>
                )) : <p className="text-muted-foreground text-sm">No tienes favoritos todavía.</p>}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
