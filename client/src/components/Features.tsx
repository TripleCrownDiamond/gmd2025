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
    <section id="candidat" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Pourquoi choisir GMD ?</h2>
          <p className="text-lg text-slate-600">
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
              className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
