import { Button } from "@/components/ui/button";
import { CheckCircle2, MapPin, Phone, Globe, UserPlus } from "lucide-react";
import volunteerImage from "@assets/generated_images/happy_young_volunteers.png";

export function Volunteers() {
  const missions = [
    "Mobiliser la jeunesse sur le terrain",
    "Promouvoir le message de rupture et d'avenir",
    "Lutter contre la désinformation sur les réseaux",
    "Garantir un taux de participation élevé"
  ];

  const joinMethods = [
    {
      icon: MapPin,
      title: "Au Quartier",
      desc: "Auprès de votre point focal Jeunes Volontaires local.",
      action: "Trouver mon point focal"
    },
    {
      icon: UserPlus,
      title: "Au QG",
      desc: "À Taouyah, Ex École Sylla Lamine.",
      action: "Voir l'itinéraire"
    },
    {
      icon: Globe,
      title: "En Ligne",
      desc: "Sur la plateforme officielle www.jeunevolontairegmd.com",
      action: "S'inscrire maintenant"
    },
    {
      icon: Phone,
      title: "Par Téléphone",
      desc: "Appelez le numéro vert gratuit.",
      action: "Appeler le 7777"
    }
  ];

  return (
    <section id="volontaires" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 skew-x-12 translate-x-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">Engagement Citoyen</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-6">
              Devenez un <br/>
              <span className="text-secondary">Jeune Volontaire</span>
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Vous souhaitez prendre une part active au processus électoral de 2025 ? 
              Rejoignez le mouvement pour porter GMD à la victoire dès le premier tour.
            </p>
            
            <ul className="space-y-4 mb-10">
              {missions.map((mission, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                  <span className="font-medium text-slate-200">{mission}</span>
                </li>
              ))}
            </ul>

            <Button className="bg-secondary text-slate-900 hover:bg-secondary/90 rounded-full px-8 h-12 text-lg font-bold shadow-lg shadow-secondary/20">
              Télécharger le Manuel du Volontaire
            </Button>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-secondary rounded-3xl rotate-3 opacity-20 blur-xl"></div>
            <img 
              src={volunteerImage} 
              alt="Jeunes Volontaires" 
              className="relative rounded-2xl shadow-2xl border-4 border-white/10 rotate-0 hover:rotate-1 transition-transform duration-500"
            />
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-slate-800 p-6 rounded-xl shadow-xl max-w-xs border border-white/10 hidden md:block">
              <p className="text-3xl font-bold text-secondary mb-1">13</p>
              <p className="text-sm text-slate-400 font-medium uppercase tracking-wide">Communes Mobilisées</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-3xl shadow-xl border border-white/10 p-10 md:p-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Comment adhérer ?</h3>
            <p className="text-slate-400">4 options simples pour rejoindre le mouvement aujourd'hui.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {joinMethods.map((method, i) => (
              <div key={i} className="flex flex-col items-center text-center group cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-white/5 text-secondary flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-slate-900 transition-colors duration-300">
                  <method.icon className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{method.title}</h4>
                <p className="text-sm text-slate-400 mb-4 h-10">{method.desc}</p>
                <span className="text-sm font-bold text-secondary group-hover:underline underline-offset-4">
                  {method.action}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
