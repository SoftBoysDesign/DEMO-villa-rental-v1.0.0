import { Bed, Flame, UtensilsCrossed, Trees, Car, Wifi } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const amenities = [
  {
    icon: Bed,
    title: "Cazare Spațioasă",
    description: "5 dormitoare amenajate cu gust, capacitate de 12 oaspeți în confort deplin",
  },
  {
    icon: Flame,
    title: "Șeminee Tradiționale",
    description: "Șeminee din piatră în zonele comune pentru seri calde de iarnă",
  },
  {
    icon: UtensilsCrossed,
    title: "Bucătărie Complet Utilată",
    description: "Bucătărie profesională pentru evenimente catering sau aventuri culinare în familie",
  },
  {
    icon: Trees,
    title: "Acces Direct la Pădure",
    description: "Acces direct la poteci de drumeție prin pădurile virgine ale Carpaților",
  },
  {
    icon: Car,
    title: "Parcare Privată",
    description: "Parcare securizată pentru până la 10 vehicule, inclusiv pentru invitați",
  },
  {
    icon: Wifi,
    title: "Conectivitate Modernă",
    description: "WiFi de mare viteză în toată proprietatea pentru lucru la distanță",
  },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Tot Ce Ai Nevoie pentru un Sejur Perfect
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Confort și natură în armonie
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((amenity, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <amenity.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-2">
                  {amenity.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {amenity.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
