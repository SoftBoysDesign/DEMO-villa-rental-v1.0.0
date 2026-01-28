"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    text: "Nunta noastră la La 5 Frați a fost pur și simplu magică. Cadrul pădurii, ospitalitatea caldă și fiecare detaliu a fost perfect. Invitații noștri încă vorbesc despre ea după ani.",
    author: "Maria și Andrei",
    context: "Nuntă, Septembrie 2025",
    rating: 5,
  },
  {
    text: "Am adus trei generații din familia noastră aici pentru o reuniune. Copiii au explorat pădurea, bunicii s-au bucurat de șemineu, iar noi toți ne-am conectat la cine lungi. Deja planificăm întoarcerea.",
    author: "Familia Ionescu",
    context: "Reuniune de Familie, August 2025",
    rating: 5,
  },
  {
    text: "Cel mai productiv retreat pe care echipa noastră l-a avut vreodată. Ceva în aerul de munte și deconectarea completă de oraș a făcut toată diferența. Recomand cu căldură oricărei companii.",
    author: "Alexandru P.",
    context: "Retreat Corporate, Octombrie 2025",
    rating: 5,
  },
  {
    text: "Să te trezești cu ceața rostogolindu-se prin pădure, cafeaua pe terasă cu vedere la munți - așa ar trebui să se simtă vacanța. O evadare adevărată de la tot.",
    author: "Elena și David",
    context: "Escapadă de Aniversare, Iulie 2025",
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Poveștile Oaspeților Noștri
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Creăm amintiri care durează o viață
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="relative">
            <CardContent className="p-8 md:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                ))}
              </div>
              <blockquote className="text-lg md:text-xl italic text-foreground mb-6">
                &ldquo;{current.text}&rdquo;
              </blockquote>
              <div>
                <p className="font-heading font-semibold text-lg">{current.author}</p>
                <p className="text-muted-foreground text-sm">{current.context}</p>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              className="p-2 hover:bg-muted rounded-full transition-colors"
              onClick={goPrev}
              aria-label="Recenzia anterioară"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Mergi la recenzia ${index + 1}`}
                />
              ))}
            </div>
            <button
              className="p-2 hover:bg-muted rounded-full transition-colors"
              onClick={goNext}
              aria-label="Recenzia următoare"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
