import { Shield, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

export function Features() {
  const features = [
    {
      icon: Shield,
      title: "Stabilité & Sécurité",
      description: "Garantir la paix sociale et la sécurité territoriale pour permettre à chaque Guinéen de prospérer."
    },
    {
      icon: TrendingUp,
      title: "Développement Économique",
      description: "Des infrastructures modernes et une économie dynamique créatrice d'emplois pour tous."
    },
    {
      icon: Users,
      title: "Jeunesse au Pouvoir",
      description: "Une place centrale accordée à la jeunesse dans les instances de décision et l'avenir du pays."
    }
  ];

  return (
    <section id="candidat" className="py-24 bg-slate-950 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Pourquoi choisir GMD ?</h2>
          <p className="text-lg text-slate-400">
            De l'homme de transition au leader élu, découvrez la vision qui transforme la Guinée.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-secondary/50 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-slate-900 transition-colors">
                <feature.icon className="w-7 h-7 text-secondary group-hover:text-slate-900 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
