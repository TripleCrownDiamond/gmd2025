import { Facebook, Instagram, Twitter, Youtube, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-secondary text-primary w-10 h-10 flex items-center justify-center rounded-full font-bold text-xl">G</div>
              <span className="text-2xl font-heading font-bold">GMD 2025</span>
            </div>
            <p className="text-gray-400 mb-6">
              Le choix de la raison pour une Guinée stable, prospère et unie. 
              Rejoignez le mouvement du renouveau.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Navigation</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-secondary transition-colors">Accueil</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Le Candidat</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Programme</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Jeunes Volontaires</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Actualités</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Liens Utiles</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-secondary transition-colors">Devenir Volontaire</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Faire un Don</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Kit de Propagande</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Espace Presse</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Mentions Légales</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPinIcon className="w-5 h-5 text-secondary mt-1" />
                <span>QG Jeunes Volontaires,<br/>Taouyah Ex École Sylla Lamine,<br/>Conakry, Guinée</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary" />
                <span>7777 (Numéro Vert)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary" />
                <span>contact@gmd2025.gn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2025 Campagne Mamadi Doumbouya. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

function MapPinIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
