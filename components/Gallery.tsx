"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Images curated via Pexels API - stored in images.json
const images = [
  {
    url: "https://images.pexels.com/photos/2662183/pexels-photo-2662183.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    description: "Exteriorul vilei la apus",
  },
  {
    url: "https://images.pexels.com/photos/7174392/pexels-photo-7174392.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    description: "Living confortabil cu șemineu",
  },
  {
    url: "https://images.pexels.com/photos/31790464/pexels-photo-31790464.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    description: "Dormitor rustic cu vedere la munți",
  },
  {
    url: "https://images.pexels.com/photos/11994903/pexels-photo-11994903.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    description: "Sufragerie din lemn",
  },
  {
    url: "https://images.pexels.com/photos/2219701/pexels-photo-2219701.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    description: "Terasă cu vedere la munți",
  },
  {
    url: "https://images.pexels.com/photos/35083012/pexels-photo-35083012.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    description: "Potecă prin pădure",
  },
  {
    url: "https://images.pexels.com/photos/29655738/pexels-photo-29655738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    description: "Decor pentru nuntă în aer liber",
  },
];

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Refugiul Tău Privat în Pădure
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Descoperă fiecare colț al vilei La 5 Frați
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={cn(
                "relative group cursor-pointer overflow-hidden rounded-lg",
                index === 0 && "md:col-span-2 md:row-span-2"
              )}
              onClick={() => openLightbox(index)}
            >
              <div className={cn(
                "relative",
                index === 0 ? "h-[400px]" : "h-[200px]"
              )}>
                <Image
                  src={image.url}
                  alt={image.description}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                <span className="text-background p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  {image.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
          <button
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/20 rounded-full"
            onClick={closeLightbox}
          >
            <X className="h-6 w-6" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/20 rounded-full"
            onClick={goPrev}
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/20 rounded-full"
            onClick={goNext}
          >
            <ChevronRight className="h-8 w-8" />
          </button>
          <div className="max-w-4xl max-h-[80vh] p-4">
            <div className="relative h-[60vh] rounded-lg overflow-hidden">
              <Image
                src={images[currentIndex].url}
                alt={images[currentIndex].description}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <p className="text-background text-center mt-4">
              {currentIndex + 1} / {images.length} - {images[currentIndex].description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
