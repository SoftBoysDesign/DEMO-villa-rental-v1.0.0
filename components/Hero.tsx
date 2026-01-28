import Image from "next/image";
import { Button } from "@/components/ui/button";

// Image from images.json - curated via Pexels API
const heroImage = {
  url: "https://images.pexels.com/photos/2662183/pexels-photo-2662183.jpeg?auto=compress&cs=tinysrgb&w=1920",
  alt: "Cabană rustică în pădure la apus de soare",
  photographer: "Josh Hild",
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-primary/10 to-background">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={heroImage.url}
          alt={heroImage.alt}
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
          Unde Sărbătorile Devin Amintiri de Neuitat
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8 animate-fade-in-up">
          În inima pădurilor Transilvaniei, La 5 Frați oferă un refugiu privat pentru nunți, reuniuni de familie și evenimente memorabile.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
          <Button size="lg" href="#contact">Planifică Evenimentul</Button>
          <Button size="lg" variant="outline" href="#gallery">Explorează Vila</Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-foreground/30 rounded-full" />
        </div>
      </div>
    </section>
  );
}
