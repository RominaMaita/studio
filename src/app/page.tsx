import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { ArrowRight, Gift, Menu } from "lucide-react";
import Logo from "@/components/logo";
import { getSpecials } from "@/lib/data";
import Recommendations from "@/components/home/recommendations";
import Link from "next/link";
import DailySpecialSidebar from "@/components/home/daily-special-sidebar";

export default function Home() {
  const specials = getSpecials();

  return (
    <div className="flex flex-col">
      <header className="p-6 pb-4 flex justify-between items-center">
        <Logo />
        <DailySpecialSidebar />
      </header>

      <div className="p-6 pt-0 space-y-8">
        <Card className="bg-primary/20 border-primary/50 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Gift className="w-6 h-6 text-primary" />
              <CardTitle className="font-headline text-2xl text-primary">Oferta de Bienvenida</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              ¡Disfruta de un café gratis con tu primera compra de repostería!
            </p>
            <Button asChild variant="default">
              <Link href="/menu">
                Ver Menú <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <section>
          <h2 className="font-headline text-2xl mb-4">Especiales del Día</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {specials.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={300}
                  height={200}
                  className="w-full h-32 object-cover"
                  data-ai-hint="coffee pastry"
                />
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Recommendations />

      </div>
    </div>
  );
}
