import { Calendar, MapPin } from "lucide-react";
import fanZoneImage from "@assets/generated_images/community_fan_zone_event.png";
import { Button } from "@/components/ui/button";

export function FanZones() {
  const events = [
    { date: "03 Déc", event: "Lancement officiel", loc: "Stade Général Lansana Conté" },
    { date: "10 Déc", event: "Caravane de la Jeunesse", loc: "Commune de Kaloum" },
    { date: "15 Déc", event: "Match de Gala GMD", loc: "Terrain de Nongo" },
    { date: "25 Déc", event: "Grand Concert de la Victoire", loc: "Esplanade du Palais" },
  ];

  return (
    <section id="fanzones" className="py-24 bg-slate-950 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Content Side */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-white mb-6">Fan Zones & Événements</h2>
            <p className="text-lg text-slate-400 mb-8">
              Vivez la campagne au cœur de l'action. Nos Fan Zones sont des espaces de convivialité, 
              d'animation et de mobilisation installés dans chaque quartier.
            </p>

            <div className="space-y-6">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Calendar className="text-secondary" /> Prochains Événements
                </h3>
                <div className="space-y-4">
                  {events.map((evt, i) => (
                    <div key={i} className="flex items-center justify-between pb-4 border-b border-white/10 last:border-0 last:pb-0">
                      <div>
                        <p className="font-bold text-white">{evt.event}</p>
                        <p className="text-sm text-slate-400 flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" /> {evt.loc}
                        </p>
                      </div>
                      <div className="bg-secondary text-slate-900 px-4 py-2 rounded-lg text-center min-w-[80px]">
                        <p className="text-xs uppercase opacity-80 font-bold">2025</p>
                        <p className="font-bold">{evt.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full h-14 text-lg font-bold bg-white text-slate-900 hover:bg-slate-200 rounded-xl">
                Voir la Carte Interactive des Zones
              </Button>
            </div>
          </div>

          {/* Visual Side */}
          <div className="lg:w-1/2">
             <div className="relative rounded-2xl overflow-hidden shadow-2xl h-full min-h-[400px]">
               <img 
                src={fanZoneImage} 
                alt="Fan Zone Animation" 
                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-white text-2xl font-bold mb-2">Ambiance Électrique</h3>
                  <p className="text-gray-200">Rejoignez des milliers de jeunes pour soutenir le candidat du renouveau.</p>
               </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
