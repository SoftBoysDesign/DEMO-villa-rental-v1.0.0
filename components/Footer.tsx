import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">La 5 Frați</h3>
            <p className="text-background/70 mb-4">
              Un refugiu privat în inima Transilvaniei, unde sărbătorile devin amintiri prețioase.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-background/70 hover:text-background transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/70 hover:text-background transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Linkuri Rapide</h4>
            <ul className="space-y-2">
              <li><a href="#gallery" className="text-background/70 hover:text-background transition-colors">Galerie</a></li>
              <li><a href="#amenities" className="text-background/70 hover:text-background transition-colors">Facilități</a></li>
              <li><a href="#events" className="text-background/70 hover:text-background transition-colors">Evenimente</a></li>
              <li><a href="#about" className="text-background/70 hover:text-background transition-colors">Despre Noi</a></li>
              <li><a href="#contact" className="text-background/70 hover:text-background transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-background/70" />
                <a href="mailto:hello@la5frati.ro" className="text-background/70 hover:text-background transition-colors">
                  hello@la5frati.ro
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-background/70" />
                <a href="tel:+40000000000" className="text-background/70 hover:text-background transition-colors">
                  +40 XXX XXX XXX
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-background/70 mt-0.5" />
                <span className="text-background/70">Covasna, România</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/50 text-sm">
          <p>&copy; {new Date().getFullYear()} La 5 Frați. Toate drepturile rezervate.</p>
        </div>
      </div>
    </footer>
  );
}
