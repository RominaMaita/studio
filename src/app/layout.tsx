import type { Metadata } from "next";
import { Belleza, Literata } from 'next/font/google';
import "./globals.css";
import { cn } from "@/lib/utils";
import BottomNav from "@/components/layout/bottom-nav";
import { Toaster } from "@/components/ui/toaster";

const fontHeadline = Belleza({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-headline',
});

const fontBody = Literata({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: "AURA Cafe Companion",
  description: "Your companion app for Café AURA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Belleza&family=Literata:ital,opsz,wght@0,7..72,200..900;1,7..72,200..900&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("h-full bg-gray-100 dark:bg-neutral-900 flex items-center justify-center", fontBody.variable, fontHeadline.variable)}>
        <div className="relative w-full max-w-[420px] h-full sm:h-[90vh] sm:max-h-[840px] bg-background text-foreground font-body shadow-2xl sm:rounded-3xl overflow-hidden flex flex-col">
          <main className="flex-1 overflow-y-auto pb-16">
            {children}
          </main>
          <BottomNav />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
