import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Volunteers } from "@/components/Volunteers";
import { FanZones } from "@/components/FanZones";
import { Program } from "@/components/Program";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background"
    >
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Program />
        <Volunteers />
        <FanZones />
      </main>
      <Footer />
    </motion.div>
  );
}
