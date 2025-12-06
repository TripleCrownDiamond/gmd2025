import { Briefcase, Lightbulb, BookOpen, HeartHandshake, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

export function Program() {
  const axes = [
    {
      icon: Briefcase,
      title: "Jeunesse & Emploi",
      desc: "Un plan Marshall pour l'emploi des jeunes avec la création de 500,000 postes en 5 ans."
    },
    {
      icon: ShieldCheck,
      title: "Sécurité & Justice",
      desc: "Renforcement de l'état de droit et modernisation de nos forces de défense et de sécurité."
    },
    {
      icon: BookOpen,
      title: "Éducation pour Tous",
      desc: "Réforme du système éducatif et construction de campus universitaires modernes en région."
    },
    {
      icon: Zap,
      title: "Indépendance Énergétique",
      desc: "Finalisation des grands barrages et investissement massif dans le solaire pour une Guinée éclairée."
    },
    {
      icon: HeartHandshake,
      title: "Réconciliation Nationale",
      desc: "Un dialogue inclusif pour panser les plaies du passé et unir tous les fils du pays."
    },
    {
      icon: Lightbulb,
      title: "Innovation & Numérique",
      desc: "Faire de la Guinée le hub technologique de l'Afrique de l'Ouest."
    }
  ];

  return (
    <section id="programme" className="py-24 bg-slate-900 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Notre Programme</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Des engagements concrets pour transformer la Guinée et améliorer le quotidien de chaque citoyen.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {axes.map((axe, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 p-8 rounded-2xl shadow-sm border border-white/10 hover:border-secondary/50 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary/20 text-secondary flex items-center justify-center mb-6">
                <axe.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{axe.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {axe.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
