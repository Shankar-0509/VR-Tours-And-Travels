import { motion } from "framer-motion";
import { Shield, MapPin, Car, Headphones } from "lucide-react";
import heroBeach from "@/assets/hero-vizag-beach.jpg";

const features = [
  { icon: MapPin, title: "Expert Guides", desc: "Local experts who know every hidden gem" },
  { icon: Car, title: "Premium Fleet", desc: "AC Sedans & SUVs with professional drivers" },
  { icon: Shield, title: "Safe & Insured", desc: "Well-maintained vehicles, full insurance" },
  { icon: Headphones, title: "24/7 Support", desc: "Always a phone call away" },
];

const About = () => (
  <section className="py-24 bg-background overflow-hidden">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-body">About Us</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            Your Trusted <br />
            <span className="text-primary">Travel Partner</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8 font-body">
            VR Tours & Travels is your gateway to exploring the enchanting beauty of Visakhapatnam and Araku Valley. 
            With years of experience crafting memorable journeys, we bring you the perfect blend of comfort, safety, 
            and unforgettable experiences. Sedan & SUV cars available for all trips.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-3 p-3">
                <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center shrink-0">
                  <f.icon className="text-primary" size={18} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">{f.title}</h3>
                  <p className="text-muted-foreground text-xs mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative">
            <img src={heroBeach} alt="Vizag Beach" className="w-full h-[500px] object-cover" />
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6">
              <p className="font-display text-4xl font-bold">5+</p>
              <p className="text-xs tracking-widest uppercase text-primary-foreground/70">Years Experience</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
