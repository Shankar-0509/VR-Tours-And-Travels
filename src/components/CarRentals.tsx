import { motion } from "framer-motion";
import { Car, Clock, MapPin, User, ArrowRight } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

const features = [
  { icon: Car, text: "Well-maintained AC vehicles" },
  { icon: Clock, text: "Flexible timing options" },
  { icon: MapPin, text: "Pick up from any location" },
  { icon: User, text: "Professional drivers" },
];

const rentals = [
  { duration: "4 Hours", km: "40 Kms", sedan: "799", suv: "1,199", bookingName: "Rental - 4 Hours (40 Kms)" },
  { duration: "8 Hours", km: "80 Kms", sedan: "1,699", suv: "2,199", bookingName: "Rental - 8 Hours (80 Kms)" },
  { duration: "12 Hours", km: "120 Kms", sedan: "2,499", suv: "2,999", bookingName: "Rental - 12 Hours (120 Kms)" },
  { duration: "24 Hours", km: "280 Kms", sedan: "2,699", suv: "3,499", bookingName: "Rental - 24 Hours (280 Kms)" },
];

const CarRentals = () => {
  const { setSelectedPackage } = useBooking();

  const handleBook = (bookingName: string) => {
    setSelectedPackage(bookingName);
    setTimeout(() => {
      const el = document.getElementById("book");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <section id="rentals" className="py-28 bg-foreground relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: "linear-gradient(45deg, white 25%, transparent 25%), linear-gradient(-45deg, white 25%, transparent 25%), linear-gradient(45deg, transparent 75%, white 75%), linear-gradient(-45deg, transparent 75%, white 75%)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs tracking-[0.35em] uppercase text-gold font-semibold font-body mb-4 bg-gold/10 px-4 py-1.5 rounded-full border border-gold/25">
            Flexible Options
          </span>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mt-2">
            Car Rental Services
          </h2>
          <p className="text-primary-foreground/50 font-body mt-4 max-w-md mx-auto text-sm leading-relaxed">
            Hourly and daily rentals with professional drivers across Visakhapatnam
          </p>
        </motion.div>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {features.map((f, i) => (
            <motion.div
              key={f.text}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-2.5 text-primary-foreground/60"
            >
              <div className="w-8 h-8 bg-gold/10 border border-gold/20 rounded-sm flex items-center justify-center">
                <f.icon size={14} className="text-gold" />
              </div>
              <span className="text-xs tracking-wider font-body">{f.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Rental cards */}
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {rentals.map((r, i) => (
            <motion.div
              key={r.duration}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-primary-foreground/5 border border-primary-foreground/10 hover:border-gold/30 hover:bg-primary-foreground/8 transition-all p-5 rounded-sm group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-primary-foreground group-hover:text-gold transition-colors">
                    {r.duration}
                  </h3>
                  <p className="text-xs text-primary-foreground/40 font-body">{r.km} included</p>
                </div>
                <Clock size={18} className="text-gold/60 mt-0.5" />
              </div>
              <div className="flex gap-3 mb-4">
                <div className="flex-1 text-center py-2 bg-primary-foreground/5 rounded-sm border border-primary-foreground/8">
                  <p className="text-[9px] text-primary-foreground/40 uppercase tracking-wider font-body mb-0.5">Sedan</p>
                  <p className="text-base font-bold text-primary-foreground font-body">₹{r.sedan}</p>
                </div>
                <div className="flex-1 text-center py-2 bg-gold/8 rounded-sm border border-gold/15">
                  <p className="text-[9px] text-gold/70 uppercase tracking-wider font-body mb-0.5">SUV</p>
                  <p className="text-base font-bold text-gold font-body">₹{r.suv}</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleBook(r.bookingName)}
                className="w-full border border-gold/30 text-gold py-2 text-xs font-semibold hover:bg-gold hover:text-foreground transition-all tracking-wider uppercase flex items-center justify-center gap-1.5 rounded-sm"
              >
                Book This Rental <ArrowRight size={11} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarRentals;
