import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBeach from "@/assets/hero-vizag-beach.jpg";
import heroAraku from "@/assets/hero-araku-valley.jpg";
import heroTemple from "@/assets/hero-temple-new.jpg";
import heroCaves from "@/assets/hero-borra-caves.jpg";
import heroWaterfall from "@/assets/hero-waterfall.jpg";
import VRLogo from "./VRLogo";

const slides = [
  { img: heroBeach, label: "Pristine Beaches", sub: "Golden sands & turquoise waters" },
  { img: heroAraku, label: "Araku Valley", sub: "Misty mountains & coffee plantations" },
  { img: heroTemple, label: "Sacred Temples", sub: "Ancient architecture & divine blessings" },
  { img: heroCaves, label: "Borra Caves", sub: "Million-year-old limestone wonders" },
  { img: heroWaterfall, label: "Waterfalls", sub: "Nature's spectacular cascades" },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img src={slides[current].img} alt={slides[current].label} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/40 to-foreground/80" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6"
        >
          <VRLogo className="w-20 h-20 mx-auto mb-4" />
          <div className="inline-block border border-primary-foreground/20 px-6 py-1.5 rounded-full mb-6">
            <span className="text-primary-foreground/70 text-xs tracking-[0.3em] uppercase font-body">Vizag · Araku · Beyond</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-primary-foreground mb-3 leading-[0.9]"
        >
          VR Tours
          <span className="block text-gold">&amp; Travels</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-primary-foreground/60 text-sm md:text-base font-body tracking-wide max-w-lg mb-10"
        >
          Where Every Journey is Memorable — Premium travel experiences across Visakhapatnam and Araku Valley
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex gap-4"
        >
          <a href="#tours" className="bg-primary-foreground text-foreground px-8 py-3.5 text-sm font-semibold hover:bg-primary-foreground/90 transition tracking-wide uppercase">
            Explore Tours
          </a>
          <a href="#book" className="border border-primary-foreground/40 text-primary-foreground px-8 py-3.5 text-sm font-semibold hover:bg-primary-foreground/10 transition tracking-wide uppercase">
            Book Now
          </a>
        </motion.div>
      </div>

      {/* Slide label */}
      <div className="absolute bottom-24 left-8 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="text-left"
          >
            <p className="text-primary-foreground/50 text-xs tracking-widest uppercase font-body">{slides[current].sub}</p>
            <p className="text-primary-foreground font-display text-2xl font-semibold">{slides[current].label}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-24 right-8 z-10 flex items-center gap-3">
        <span className="text-primary-foreground/60 text-xs font-body">{String(current + 1).padStart(2, "0")}</span>
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-0.5 transition-all duration-500 ${i === current ? "w-8 bg-gold" : "w-4 bg-primary-foreground/30"}`}
            />
          ))}
        </div>
        <span className="text-primary-foreground/60 text-xs font-body">{String(slides.length).padStart(2, "0")}</span>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="text-primary-foreground/40" size={20} />
      </motion.div>
    </section>
  );
};

export default Hero;
