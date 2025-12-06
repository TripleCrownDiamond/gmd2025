import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/presidential_candidate_hero_image.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Mamadi Doumbouya"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary border border-secondary/30 rounded-full text-sm font-bold mb-6 backdrop-blur-sm">
            Élections Présidentielles 2025
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-6">
            Le renouveau, <br />
            <span className="text-secondary">c'est maintenant.</span>
          </h1>
          <p className="text-xl text-gray-100 mb-8 leading-relaxed max-w-lg">
            Pour la stabilité, le développement et l'avenir de la jeunesse guinéenne. 
            Mamadi Doumbouya est le choix de la raison et du cœur.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-primary-foreground font-bold text-lg h-14 px-8 rounded-full shadow-lg shadow-secondary/20">
              Je rejoins les Volontaires
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 font-medium text-lg h-14 px-8 rounded-full backdrop-blur-md">
              Découvrir le Programme
            </Button>
          </div>
        </motion.div>

        {/* Right side could be empty or have a floating element */}
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-xs uppercase tracking-widest">Découvrir</span>
        <div className="w-px h-12 bg-linear-to-b from-white/0 via-white/50 to-white/0" />
      </motion.div>
    </section>
  );
}
