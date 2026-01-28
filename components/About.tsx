import { MapPin, Droplets, Mountain, Wind } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="aspect-[4/3] bg-secondary/20 rounded-lg flex items-center justify-center">
              <span className="text-muted-foreground">Imagine Proprietate</span>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Povestea La 5 Frați
            </h2>
            <p className="text-muted-foreground mb-4">
              O moștenire de familie în inima Transilvaniei
            </p>

            <div className="space-y-4 text-foreground/80">
              <p>
                La 5 Frați a început ca un vis împărtășit de cinci frați care au crescut explorând aceste păduri. Când au moștenit pământul bunicului lor în Covasna, au știut că vor să împartă acest loc magic cu alții.
              </p>
              <p>
                De-a lungul anilor de renovare atentă, frații au transformat gospodăria tradițională românească într-un refugiu primitor, păstrând în același timp caracterul autentic. Fiecare grindă, fiecare piatră spune o poveste a patrimoniului transilvanean.
              </p>
              <p>
                Astăzi, La 5 Frați este mai mult decât o proprietate de închiriat - este o invitație de a experimenta căldura ospitalității românești, liniștea naturii neatinse și bucuria de a te reuni cu cei pe care îi iubești cel mai mult.
              </p>
            </div>

            {/* Location Highlights */}
            <div className="mt-8 pt-8 border-t">
              <h3 className="font-heading text-xl font-semibold mb-4">Descoperă Covasna</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Droplets className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Cunoscută drept &quot;Orașul celor 1.000 de Izvoare Minerale&quot;</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mountain className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Poartă către Munții Carpați</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Bogată în patrimoniu cultural românesc și maghiar</span>
                </div>
                <div className="flex items-start gap-3">
                  <Wind className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Renumită pentru izvoarele terapeutice și aerul proaspăt</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
