import { CTA } from "@/components/home/cta";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { Footer } from "@/components/ui/footer";
import { Frameworks } from "@/components/home/framework";
import { Header } from "@/components/ui/header";
import { Info } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="flex items-center justify-center gap-2 border-y border-blue-500/20 bg-blue-500/5 px-4 py-3 text-center text-sm text-muted-foreground">
        <Info className="h-4 w-4 shrink-0 text-blue-500" />
        <p>
          <span className="font-medium text-foreground">Demo Environment:</span>{" "}
          Some backend services are temporarily unavailable due to infrastructure
          limitations. Frontend and authentication remain accessible.
        </p>
      </div>
      <Header />


      <Hero />
      <Frameworks />
      <Features />
      <CTA />
      <Footer />
    </main>
  );
}