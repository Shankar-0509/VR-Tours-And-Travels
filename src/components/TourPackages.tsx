import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronRight, X, Clock, Users, ArrowRight } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

import simhachalam from "@/assets/tours/simhachalam.jpg";
import lumbiniPark from "@/assets/tours/lumbini-park.jpg";
import kailasagiri from "@/assets/tours/kailasagiri.jpg";
import rkBeach from "@/assets/tours/rk-beach.jpg";
import submarineMuseum from "@/assets/tours/submarine-museum.jpg";
import bheemiliBeach from "@/assets/tours/bheemili-beach.jpg";
import rushikondaBeach from "@/assets/tours/rushikonda-beach.jpg";
import thotlakonda from "@/assets/tours/thotlakonda.jpg";
import yaradaBeach from "@/assets/tours/yarada-beach.jpg";
import rossHillChurch from "@/assets/tours/ross-hill-church.jpg";
import borraCaves from "@/assets/tours/borra-caves.jpg";
import ananthagiriWaterfalls from "@/assets/tours/ananthagiri-waterfalls.jpg";
import galikondaViewPoint from "@/assets/tours/galikonda-view-point.jpg";
import coffeeMuseum from "@/assets/tours/coffee-museum.jpg";
import padmapuramGardens from "@/assets/tours/padmapuram-gardens.jpg";
import tribalMuseum from "@/assets/tours/tribal-museum.jpg";
import woodenBridge from "@/assets/tours/wooden-bridge.jpg";
import katikiWaterfalls from "@/assets/tours/katiki-waterfalls.jpg";

interface Package {
  name: string;
  duration: string;
  sedan: string;
  suv: string;
  places: string[];
  images: { src: string; label: string }[];
  highlight?: string;
  emoji: string;
}

const packages: Package[] = [
  {
    name: "Local Sightseeing – Plan A",
    duration: "Full Day",
    sedan: "2,999", suv: "3,499",
    highlight: "Most Popular",
    emoji: "🏖️",
    places: ["Simhachalam", "Lumbini Park", "Kailasagiri", "Teneti Park", "Vuda Park", "Submarine Museum", "Aircraft Museum", "RK Beach", "Fishing Harbour Boating", "Central Park"],
    images: [
      { src: simhachalam, label: "Simhachalam Temple" },
      { src: lumbiniPark, label: "Lumbini Park" },
      { src: kailasagiri, label: "Kailasagiri" },
      { src: rkBeach, label: "RK Beach" },
      { src: submarineMuseum, label: "Submarine Museum" },
    ],
  },
  {
    name: "Local Sightseeing – Plan B",
    duration: "Full Day",
    sedan: "2,499", suv: "2,999",
    emoji: "🌊",
    places: ["Bheemili Beach", "Natural Rock Arch", "Thotlakonda", "Rama Naidu Studio", "Rushikonda Beach", "Venkateswara Swami Temple", "ISKON Temple", "Vizag View Point", "Kambalakonda", "Zoo Park"],
    images: [
      { src: bheemiliBeach, label: "Bheemili Beach" },
      { src: rushikondaBeach, label: "Rushikonda Beach" },
      { src: thotlakonda, label: "Thotlakonda" },
    ],
  },
  {
    name: "4 Points – Out Sightseeing",
    duration: "Half Day",
    sedan: "2,499", suv: "2,999",
    emoji: "⛵",
    places: ["Yarada Beach", "Ross Hill Church", "Light House", "Port Area"],
    images: [
      { src: yaradaBeach, label: "Yarada Beach" },
      { src: rossHillChurch, label: "Ross Hill Church" },
    ],
  },
  {
    name: "Araku Sightseeing",
    duration: "Full Day",
    sedan: "4,999", suv: "5,999",
    highlight: "Best Value",
    emoji: "🏔️",
    places: ["Borra Caves", "Ananthagiri Waterfalls", "Ananthagiri Coffee Plantation", "Galikonda View Point", "Coffee Museum", "Tribes Museum", "Padmapuram Gardens", "Shooting Spots"],
    images: [
      { src: borraCaves, label: "Borra Caves" },
      { src: ananthagiriWaterfalls, label: "Ananthagiri Waterfalls" },
      { src: galikondaViewPoint, label: "Galikonda View Point" },
      { src: coffeeMuseum, label: "Coffee Museum" },
      { src: padmapuramGardens, label: "Padmapuram Gardens" },
    ],
  },
  {
    name: "3-Day Trip",
    duration: "3 Days",
    sedan: "9,999", suv: "12,499",
    emoji: "🗺️",
    places: [
      "Day 1: Simhachalam, Kailasagiri, Zoo Park, Kambalakonda, Rushikonda Beach",
      "Day 2: Teneti Park, Vuda Park, Lumbini Park, RK Beach, Fishing Harbour",
      "Day 3: Borra Caves, Ananthagiri Waterfalls, Galikonda, Coffee Museum, Padmapuram",
    ],
    images: [
      { src: simhachalam, label: "Simhachalam" },
      { src: borraCaves, label: "Borra Caves" },
      { src: tribalMuseum, label: "Tribal Museum" },
    ],
  },
  {
    name: "2-Day Trip",
    duration: "2 Days",
    sedan: "7,499", suv: "8,499",
    emoji: "🌿",
    places: ["Borra Caves", "Ananthagiri Waterfalls", "Wooden Bridge", "Galikonda View Point", "Coffee Museum", "Tribes Museum", "Padmapuram Gardens", "Chaparai", "Madagada View Point", "Katiki Waterfalls"],
    images: [
      { src: woodenBridge, label: "Wooden Bridge" },
      { src: katikiWaterfalls, label: "Katiki Waterfalls" },
      { src: ananthagiriWaterfalls, label: "Ananthagiri Falls" },
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const TourPackages = () => {
  const [selectedPkg, setSelectedPkg] = useState<Package | null>(null);
  const { setSelectedPackage } = useBooking();

  const handleBookPackage = (pkg: Package) => {
    setSelectedPackage(pkg.name);
    // Scroll to booking section smoothly
    setTimeout(() => {
      const el = document.getElementById("book");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  return (
    <section id="tours" className="py-28 bg-blue-soft relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, hsl(220,70%,35%) 1px, transparent 0)", backgroundSize: "32px 32px" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs tracking-[0.35em] uppercase text-primary font-semibold font-body mb-4 bg-primary/8 px-4 py-1.5 rounded-full border border-primary/15">
            Our Packages
          </span>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mt-2">
            Tour Packages
          </h2>
          <p className="text-muted-foreground font-body mt-4 max-w-md mx-auto text-sm leading-relaxed">
            Handcrafted experiences across Vizag, Araku & beyond — choose your perfect journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group bg-card border border-border hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-400 overflow-hidden relative flex flex-col rounded-sm"
            >
              {pkg.highlight && (
                <motion.div
                  initial={{ x: 40, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 + 0.3 }}
                  className="absolute top-4 right-0 bg-accent text-accent-foreground pl-3 pr-4 py-1 text-[10px] font-bold tracking-wider uppercase z-10 rounded-l-full shadow-lg"
                >
                  {pkg.highlight}
                </motion.div>
              )}

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <motion.img
                  src={pkg.images[0]?.src}
                  alt={pkg.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/20 to-transparent" />
                {/* Image count badge */}
                {pkg.images.length > 1 && (
                  <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full font-body">
                    {pkg.images.length} photos
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock size={11} className="text-white/70" />
                    <span className="text-[10px] text-white/70 tracking-widest uppercase font-body">{pkg.duration}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white leading-tight">{pkg.name}</h3>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                {/* Pricing */}
                <div className="flex gap-3 mb-5">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="flex-1 bg-secondary/80 py-3 text-center rounded-sm border border-border/50"
                  >
                    <p className="text-[9px] text-muted-foreground tracking-wider uppercase font-body mb-0.5">Sedan</p>
                    <p className="text-lg font-bold text-foreground font-body leading-none">₹{pkg.sedan}</p>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="flex-1 bg-primary/8 py-3 text-center rounded-sm border border-primary/20"
                  >
                    <p className="text-[9px] text-primary/80 tracking-wider uppercase font-body mb-0.5">SUV</p>
                    <p className="text-lg font-bold text-primary font-body leading-none">₹{pkg.suv}</p>
                  </motion.div>
                </div>

                {/* Places */}
                <div className="space-y-1.5 mb-5 flex-1">
                  {pkg.places.slice(0, 4).map((p) => (
                    <div key={p} className="flex items-start gap-2 text-xs text-muted-foreground font-body">
                      <MapPin size={10} className="text-primary mt-0.5 shrink-0" />
                      <span className="line-clamp-1">{p}</span>
                    </div>
                  ))}
                  {pkg.places.length > 4 && (
                    <motion.p
                      whileHover={{ x: 3 }}
                      className="text-xs text-primary font-semibold pl-4 flex items-center gap-1 cursor-default"
                    >
                      <ChevronRight size={11} /> +{pkg.places.length - 4} more places
                    </motion.p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedPkg(pkg)}
                    className="flex-1 border border-border text-foreground py-2.5 text-xs font-semibold hover:bg-secondary hover:border-primary/30 transition-all tracking-wider uppercase flex items-center justify-center gap-1.5 rounded-sm"
                  >
                    Gallery <ChevronRight size={11} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: "hsl(220,70%,28%)" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleBookPackage(pkg)}
                    className="flex-1 bg-primary text-primary-foreground py-2.5 text-xs font-semibold transition-all tracking-wider uppercase flex items-center justify-center gap-1.5 rounded-sm"
                  >
                    Book Package <ArrowRight size={11} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gallery Modal */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedPkg(null)}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="bg-card max-w-4xl w-full max-h-[88vh] overflow-auto rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card z-10">
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground">{selectedPkg.name}</h3>
                  <p className="text-xs text-muted-foreground font-body mt-0.5 flex items-center gap-1">
                    <Clock size={11} /> {selectedPkg.duration}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { setSelectedPkg(null); handleBookPackage(selectedPkg); }}
                    className="bg-primary text-primary-foreground px-5 py-2 text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 rounded-sm"
                  >
                    Book This <ArrowRight size={12} />
                  </motion.button>
                  <button onClick={() => setSelectedPkg(null)} className="text-muted-foreground hover:text-foreground transition p-1">
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-1 p-1">
                {selectedPkg.images.map((img, i) => (
                  <motion.div
                    key={img.label}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.07 }}
                    className="relative group/img aspect-[4/3] overflow-hidden"
                  >
                    <img src={img.src} alt={img.label} className="w-full h-full object-cover group-hover/img:scale-108 transition-transform duration-600" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <p className="text-white text-xs font-medium font-body">{img.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="p-6 border-t border-border">
                <h4 className="text-sm font-bold text-foreground mb-3 font-body flex items-center gap-2">
                  <MapPin size={13} className="text-primary" /> All Places Covered
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedPkg.places.map((p) => (
                    <span key={p} className="bg-secondary text-xs text-muted-foreground px-3 py-1.5 rounded-full font-body border border-border/50">{p}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TourPackages;
