import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import simhachalam from "@/assets/tours/simhachalam.jpg";
import iskconTemple from "@/assets/tours/iskcon-temple.jpg";
import venkateswaraTemple from "@/assets/tours/venkateswara-temple.jpg";

interface TemplePkg {
  name: string;
  sedan: string;
  suv: string;
  places: string[];
  bookingName: string;
}

const templePkgs: TemplePkg[] = [
  { name: "Vizag Local Temple Package", bookingName: "Vizag Local Temple Package", sedan: "2,999", suv: "3,499", places: ["Simhachalam", "Mahalakshmi Temple", "Kanaka Mahalakshmi Temple", "Iskcon Temple", "Kali Mata Temple", "TTD Venkateswara Temple", "Sampath Vinayaka Temple"] },
  { name: "Vizianagaram Temple Package", bookingName: "Vizianagaram Temple Package", sedan: "3,499", suv: "4,499", places: ["Pydithalli Temple", "Ramanarayanam Temple", "Ramatheertham"] },
  { name: "Srikakulam Temple Package", bookingName: "Srikakulam Temple Package", sedan: "5,499", suv: "6,999", places: ["Arasavilli", "Srimukhalingam", "Srikurmam"] },
  { name: "Venkateswara Swamy (Vadapalli + Annavaram)", bookingName: "Venkateswara Swamy (Vadapalli + Annavaram)", sedan: "7,999", suv: "9,999", places: ["Vadapalli", "Annavaram"] },
  { name: "Ammavari Temples", bookingName: "Ammavari Temples", sedan: "4,999", suv: "5,999", places: ["Nookalamma Temple", "Talupulamma Lova Temple"] },
  { name: "Vijayawada (Annavaram, Dwaraka Tirumala, Rajahmundry)", bookingName: "Vijayawada (Including Annavaram, Dwaraka Tirumala, Rajahmundry)", sedan: "11,999", suv: "15,999", places: ["Kanaka Durga Temple", "Annavaram", "Dwaraka Tirumala", "Rajahmundry River (Godavari)"] },
  { name: "One Day Pancharama Kshetras", bookingName: "One Day Pancharama Kshetras", sedan: "9,999", suv: "12,499", places: ["Amararam", "Somaram", "Ksheeraram", "Draksharamam", "Kumararam"] },
];

const bgImages = [simhachalam, iskconTemple, venkateswaraTemple];

const TemplePackages = () => {
  const { setSelectedPackage } = useBooking();

  const handleBookPackage = (bookingName: string) => {
    setSelectedPackage(bookingName);
    setTimeout(() => {
      const el = document.getElementById("book");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <section id="temples" className="py-28 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.04]">
        <img src={simhachalam} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs tracking-[0.35em] uppercase text-accent font-semibold font-body mb-4 bg-accent/10 px-4 py-1.5 rounded-full border border-accent/20">
            Divine Journeys
          </span>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mt-2">
            Temple Tour Packages
          </h2>
          <p className="text-muted-foreground font-body mt-4 max-w-md mx-auto text-sm leading-relaxed">
            Sacred pilgrimages to divine destinations across Andhra Pradesh
          </p>
        </motion.div>

        {/* Featured images */}
        <div className="grid grid-cols-3 gap-2 mb-16 max-w-3xl mx-auto">
          {bgImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="aspect-[3/2] overflow-hidden rounded-sm"
            >
              <motion.img
                src={img} alt="Temple"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.07 }}
                transition={{ duration: 0.6 }}
              />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {templePkgs.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-card border border-border p-6 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5 transition-all group rounded-sm flex flex-col"
            >
              <h3 className="font-display text-lg font-bold text-foreground mb-4 group-hover:text-primary transition-colors leading-snug">
                {pkg.name}
              </h3>

              <div className="flex gap-3 mb-5">
                <div className="flex-1 bg-secondary/80 py-2.5 text-center rounded-sm border border-border/50">
                  <p className="text-[9px] text-muted-foreground tracking-wider uppercase font-body mb-0.5">Sedan</p>
                  <p className="text-base font-bold text-foreground font-body">₹{pkg.sedan}</p>
                </div>
                <div className="flex-1 bg-accent/8 py-2.5 text-center rounded-sm border border-accent/20">
                  <p className="text-[9px] text-accent/80 tracking-wider uppercase font-body mb-0.5">SUV</p>
                  <p className="text-base font-bold text-accent font-body">₹{pkg.suv}</p>
                </div>
              </div>

              <div className="space-y-1.5 mb-5 flex-1">
                {pkg.places.map((p) => (
                  <div key={p} className="flex items-start gap-2 text-xs text-muted-foreground font-body">
                    <MapPin size={10} className="text-accent mt-0.5 shrink-0" />
                    {p}
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleBookPackage(pkg.bookingName)}
                className="w-full bg-primary text-primary-foreground py-2.5 text-xs font-semibold hover:opacity-90 transition tracking-wider uppercase flex items-center justify-center gap-1.5 rounded-sm mt-auto"
              >
                Book This Package <ArrowRight size={12} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TemplePackages;
