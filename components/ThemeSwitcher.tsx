"use client";

import { useState, useEffect } from "react";

const palettes = {
  "forest-retreat": {
    name: "Forest Retreat",
    colors: {
      "--primary": "145 33% 27%",
      "--primary-foreground": "33 50% 97%",
      "--secondary": "31 24% 44%",
      "--secondary-foreground": "33 50% 97%",
      "--accent": "28 50% 65%",
      "--accent-foreground": "150 30% 14%",
      "--background": "33 50% 97%",
      "--foreground": "150 30% 14%",
      "--muted": "33 20% 92%",
      "--muted-foreground": "150 15% 40%",
      "--card": "33 40% 98%",
      "--card-foreground": "150 30% 14%",
      "--border": "33 25% 88%",
      "--input": "33 25% 88%",
      "--ring": "145 33% 27%",
    },
  },
  "mountain-lodge": {
    name: "Mountain Lodge",
    colors: {
      "--primary": "215 14% 34%",
      "--primary-foreground": "30 18% 96%",
      "--secondary": "140 18% 30%",
      "--secondary-foreground": "30 18% 96%",
      "--accent": "43 74% 49%",
      "--accent-foreground": "215 26% 22%",
      "--background": "30 18% 96%",
      "--foreground": "215 26% 22%",
      "--muted": "30 12% 90%",
      "--muted-foreground": "215 10% 45%",
      "--card": "30 15% 97%",
      "--card-foreground": "215 26% 22%",
      "--border": "30 15% 85%",
      "--input": "30 15% 85%",
      "--ring": "215 14% 34%",
    },
  },
  "rustic-elegance": {
    name: "Rustic Elegance",
    colors: {
      "--primary": "20 56% 40%",
      "--primary-foreground": "43 100% 99%",
      "--secondary": "83 14% 43%",
      "--secondary-foreground": "43 100% 99%",
      "--accent": "38 41% 60%",
      "--accent-foreground": "25 41% 16%",
      "--background": "43 100% 99%",
      "--foreground": "25 41% 16%",
      "--muted": "40 30% 93%",
      "--muted-foreground": "25 20% 40%",
      "--card": "43 60% 98%",
      "--card-foreground": "25 41% 16%",
      "--border": "40 25% 88%",
      "--input": "40 25% 88%",
      "--ring": "20 56% 40%",
    },
  },
};

export default function ThemeSwitcher() {
  const [currentPalette, setCurrentPalette] = useState<string>("forest-retreat");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("la5frati-palette");
    if (saved && palettes[saved as keyof typeof palettes]) {
      setCurrentPalette(saved);
      applyPalette(saved);
    }
  }, []);

  const applyPalette = (paletteKey: string) => {
    const palette = palettes[paletteKey as keyof typeof palettes];
    if (!palette) return;

    const root = document.documentElement;
    Object.entries(palette.colors).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });

    localStorage.setItem("la5frati-palette", paletteKey);
  };

  const handleSwitch = (paletteKey: string) => {
    setCurrentPalette(paletteKey);
    applyPalette(paletteKey);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-card shadow-lg border border-border flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Change color theme"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a10 10 0 0 1 0 20" fill="currentColor" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-card rounded-lg shadow-xl border border-border p-3 min-w-[200px]">
          <p className="text-xs text-muted-foreground mb-2 font-medium">Color Theme</p>
          <div className="space-y-2">
            {Object.entries(palettes).map(([key, palette]) => (
              <button
                key={key}
                onClick={() => handleSwitch(key)}
                className={`w-full flex items-center gap-3 p-2 rounded-md transition-colors ${
                  currentPalette === key
                    ? "bg-primary/10 border border-primary"
                    : "hover:bg-muted border border-transparent"
                }`}
              >
                <div className="flex -space-x-1">
                  <div className="w-5 h-5 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: `hsl(${palette.colors["--primary"]})` }} />
                  <div className="w-5 h-5 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: `hsl(${palette.colors["--secondary"]})` }} />
                  <div className="w-5 h-5 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: `hsl(${palette.colors["--accent"]})` }} />
                </div>
                <span className="text-sm font-medium">{palette.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
