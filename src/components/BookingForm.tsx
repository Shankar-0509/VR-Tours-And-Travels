import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Send, CheckCircle, Sparkles } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

const packageOptions = [
  "Local Sightseeing – Plan A",
  "Local Sightseeing – Plan B",
  "4 Points – Out Sightseeing",
  "Araku Sightseeing",
  "3-Day Trip",
  "2-Day Trip",
  "Vizag Local Temple Package",
  "Vizianagaram Temple Package",
  "Srikakulam Temple Package",
  "Venkateswara Swamy (Vadapalli + Annavaram)",
  "Ammavari Temples",
  "Vijayawada (Including Annavaram, Dwaraka Tirumala, Rajahmundry)",
  "One Day Pancharama Kshetras",
  "Rental - 4 Hours (40 Kms)",
  "Rental - 8 Hours (80 Kms)",
  "Rental - 12 Hours (120 Kms)",
  "Rental - 24 Hours (280 Kms)",
];

const inputClass =
  "w-full border-b-2 border-border bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors duration-200 font-body";

const BookingForm = () => {
  const { selectedPackage, setSelectedPackage } = useBooking();
  const [form, setForm] = useState({
    name: "", mobile: "", pickup: "", date: "", pkg: "", travelers: "", special: "",
  });
  const [highlighted, setHighlighted] = useState(false);
  const selectRef = useRef<HTMLSelectElement>(null);

  // When context package changes, update form and flash highlight
  useEffect(() => {
    if (selectedPackage) {
      setForm((f) => ({ ...f, pkg: selectedPackage }));
      setHighlighted(true);
      const t = setTimeout(() => setHighlighted(false), 2500);
      // Focus the select briefly so user notices
      selectRef.current?.focus();
      return () => clearTimeout(t);
    }
  }, [selectedPackage]);

  const handleSubmit = () => {
    const msg = `Hello VR Tours & Travels! I'd like to book:\n\nName: ${form.name}\nMobile: ${form.mobile}\nPickup: ${form.pickup}\nDate: ${form.date}\nPackage: ${form.pkg}\nTravelers: ${form.travelers}\nSpecial: ${form.special || "None"}`;
    window.open(`https://wa.me/919346799058?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const update = (key: string, val: string) => {
    setForm((f) => ({ ...f, [key]: val }));
    if (key === "pkg") setSelectedPackage(val);
  };

  return (
    <section id="book" className="py-28 bg-blue-soft relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <span className="inline-block text-xs tracking-[0.35em] uppercase text-primary font-semibold font-body mb-4 bg-primary/8 px-4 py-1.5 rounded-full border border-primary/15 w-fit">
              Ready to Go?
            </span>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Book Your <br />
              <span className="text-primary">Journey Today</span>
            </h2>
            <p className="text-muted-foreground font-body mb-10 leading-relaxed">
              Fill in your details and we'll arrange everything for you. You can also reach us directly by phone or WhatsApp.
            </p>

            <div className="space-y-4">
              {[
                { num: "7659987391", label: "Primary Contact" },
                { num: "9346799058", label: "WhatsApp" },
              ].map((c) => (
                <motion.a
                  key={c.num}
                  href={`tel:${c.num}`}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"
                >
                  <div className="w-11 h-11 bg-primary/10 border border-primary/20 flex items-center justify-center rounded-sm group-hover:bg-primary group-hover:border-primary transition-all">
                    <Phone size={15} className="text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm font-bold font-body tracking-wider">{c.num}</p>
                    <p className="text-xs text-muted-foreground font-body">{c.label}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mt-10">
              {["Safe & Insured", "24/7 Available", "5★ Rated"].map((b) => (
                <span key={b} className="flex items-center gap-1.5 text-xs text-muted-foreground font-body bg-card border border-border px-3 py-1.5 rounded-full">
                  <CheckCircle size={11} className="text-primary" /> {b}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-card border border-border shadow-xl shadow-primary/5 rounded-sm overflow-hidden"
          >
            {/* Form header */}
            <div className="bg-foreground px-8 py-5 flex items-center gap-3">
              <Sparkles size={16} className="text-gold" />
              <p className="text-primary-foreground text-sm font-bold tracking-wider uppercase font-body">
                Booking Request
              </p>
            </div>

            <div className="px-8 py-7 space-y-1">
              <input
                placeholder="Full Name *"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className={inputClass}
              />
              <input
                placeholder="Mobile Number *"
                value={form.mobile}
                onChange={(e) => update("mobile", e.target.value)}
                className={inputClass}
              />
              <input
                placeholder="Pickup Location *"
                value={form.pickup}
                onChange={(e) => update("pickup", e.target.value)}
                className={inputClass}
              />
              <input
                type="date"
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                className={inputClass}
              />

              {/* Package selector with highlight animation */}
              <div className="relative">
                <AnimatePresence>
                  {highlighted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute -inset-2 bg-primary/10 border border-primary/30 rounded-sm pointer-events-none z-10"
                    />
                  )}
                </AnimatePresence>
                {highlighted && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-7 left-0 text-[10px] text-primary font-bold tracking-wider uppercase font-body flex items-center gap-1"
                  >
                    <Sparkles size={9} /> Package selected!
                  </motion.div>
                )}
                <select
                  ref={selectRef}
                  value={form.pkg}
                  onChange={(e) => update("pkg", e.target.value)}
                  className={inputClass + " bg-card cursor-pointer relative z-20"}
                >
                  <option value="">Select Package *</option>
                  {packageOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <input
                placeholder="Number of Travelers *"
                value={form.travelers}
                onChange={(e) => update("travelers", e.target.value)}
                className={inputClass}
              />
              <textarea
                placeholder="Special Requirements (Optional)"
                value={form.special}
                onChange={(e) => update("special", e.target.value)}
                rows={2}
                className={inputClass + " resize-none"}
              />
            </div>

            <div className="px-8 pb-8 flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                className="flex-1 bg-green-600 text-white py-3.5 text-xs font-bold hover:bg-green-700 transition tracking-wider uppercase flex items-center justify-center gap-2 rounded-sm"
              >
                <Send size={13} /> Send via WhatsApp
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                href="tel:7659987391"
                className="flex-1 bg-primary text-primary-foreground py-3.5 text-xs font-bold hover:opacity-90 transition tracking-wider uppercase flex items-center justify-center gap-2 rounded-sm"
              >
                <Phone size={13} /> Call Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
