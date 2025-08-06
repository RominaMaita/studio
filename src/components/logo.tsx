import { cn } from "@/lib/utils";
import { Coffee } from "lucide-react";

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <Coffee className="h-6 w-6" />
      <h1 className="font-headline text-3xl tracking-wider">AURA</h1>
    </div>
  );
}
