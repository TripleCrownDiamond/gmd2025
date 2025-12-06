import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/president_mamadi_doumbouya_portrait.png";

export function Hero() {
  return (
    <section className="relative min-h-[105vh] md:min-h-[90vh] flex items-end md:items-center pb-24 md:pb-20 pt-20 overflow-hidden bg-slate-950">
      {/* Background Image with Deep Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Mamadi Doumbouya"
          className="w-full h-full object-cover object-[calc(50%-10px)_top] md:object-[75%_center] opacity-100"
        />
        {/* Stronger gradient for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent md:bg-gradient-to-r md:from-slate-950 md:via-slate-950/80 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
        
        {/* Modern Mesh Gradient Effect */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full mix-blend-overlay" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[100px] rounded-full mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-secondary font-bold text-sm mb-8 shadow-lg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            Élections Présidentielles 2025
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-white leading-[0.9] mb-8 tracking-tight">
            Le <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Renouveau</span>, <br />
            <span className="text-secondary drop-shadow-md">C'est Maintenant.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-xl font-light border-l-4 border-secondary pl-6">
            Stabilité. Développement. Avenir. <br/>
            <span className="text-white font-medium">Mamadi Doumbouya</span>, le choix d'une Guinée unie.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-slate-900 font-bold text-lg h-16 px-10 rounded-2xl shadow-[0_0_30px_-10px_rgba(255,215,0,0.6)] transition-all hover:scale-105">
              Je rejoins les Volontaires
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium text-lg h-16 px-10 rounded-2xl backdrop-blur-md transition-all">
              Découvrir le Programme
            </Button>
          </div>
        </motion.div>

        {/* Right side - Floating Glass Card (Material Fresh) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:block relative"
        >
           <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 blur-3xl rounded-full" />
           {/* Maybe a statistic or quote card here? keeping it clean for now */}
        </motion.div>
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