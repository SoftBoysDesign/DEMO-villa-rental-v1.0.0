import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const events = [
  {
    name: "Nunți",
    description: "Rostește-ți jurămintele înconjurat de păduri seculare și crestele munților. Proprietatea găzduiește ceremonii pentru până la 80 de invitați, cu spațiu interior pentru recepție de 50 de persoane.",
    capacity: "Până la 80 de invitați",
  },
  {
    name: "Reuniuni de Familie",
    description: "Reconectează-te cu cei dragi într-un cadru care încurajează apropierea. Multiple spații comune, zone în aer liber și activități pentru toate vârstele.",
    capacity: "Până la 25 de oaspeți cazați",
  },
  {
    name: "Retreat-uri Corporate",
    description: "Inspiră-ți echipa cu aerul proaspăt de munte și colaborare concentrată. Spații de întâlnire, activități de team-building și intimitate completă.",
    capacity: "Până la 15 profesioniști",
  },
  {
    name: "Aniversări și Sărbători",
    description: "Zilele de naștere, aniversările și realizările vieții merită un cadru memorabil. Pachete personalizabile pentru fiecare tip de celebrare.",
    capacity: "Personalizat după nevoile tale",
  },
];

export default function Events() {
  return (
    <section id="events" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Sărbătorește Momentele Speciale ale Vieții
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            De la întâlniri intime la celebrări grandioase
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {events.map((event, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-1/3 h-48 md:h-auto bg-secondary/20 flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Imagine Eveniment</span>
                </div>
                <div className="flex-1">
                  <CardHeader>
                    <CardTitle className="font-heading">{event.name}</CardTitle>
                    <span className="text-sm text-accent font-medium">{event.capacity}</span>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{event.description}</p>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" href="#contact">Solicită Informații despre Eveniment</Button>
        </div>
      </div>
    </section>
  );
}
