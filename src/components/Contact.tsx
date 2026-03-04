import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Instagram } from "lucide-react";

const contactItems = [
  {
    icon: Phone,
    title: "Phone",
    lines: [
      { text: "76599 87391", href: "tel:7659987391" },
      { text: "93467 99058", href: "tel:9346799058" },
    ],
  },
  {
    icon: MapPin,
    title: "Location",
    lines: [
      { text: "Visalakshi Nagar, Hanumanthavaka Junction, Visakhapatnam - 530040" },
    ],
  },
  {
    icon: Clock,
    title: "Hours",
    lines: [
      { text: "Mon – Sat: 9 AM – 8 PM" },
      { text: "Sunday: 9 AM – 6 PM" },
      { text: "Emergency: 24/7", highlight: true },
    ],
  },
];

const Contact = () => (
  <section id="contact" className="py-24 bg-foreground">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-xs tracking-[0.3em] uppercase text-primary-foreground/40 mb-3 font-body">Reach Out</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
          Get In Touch
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-primary-foreground/10 max-w-4xl mx-auto">
        {contactItems.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-foreground p-8"
          >
            <item.icon className="text-gold mb-4" size={20} />
            <h3 className="font-display text-xl font-semibold text-primary-foreground mb-4">{item.title}</h3>
            {item.lines.map((line, i) => (
              (line as any).href ? (
                <a key={i} href={(line as any).href} className="block text-primary-foreground/60 hover:text-gold transition text-sm font-body mb-1">
                  {line.text}
                </a>
              ) : (
                <p key={i} className={`text-sm font-body mb-1 ${(line as any).highlight ? "text-gold font-medium" : "text-primary-foreground/60"}`}>
                  {line.text}
                </p>
              )
            ))}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex justify-center gap-4 mt-12"
      >
        <a href="tel:7659987391" className="border border-primary-foreground/20 text-primary-foreground px-8 py-3 text-xs font-semibold hover:bg-primary-foreground/10 transition tracking-wider uppercase">
          Call Now
        </a>
        <a href="https://wa.me/919346799058" target="_blank" rel="noopener noreferrer" className="bg-green-600 text-primary-foreground px-8 py-3 text-xs font-semibold hover:bg-green-700 transition tracking-wider uppercase">
          WhatsApp
        </a>
        <a href="https://instagram.com/vinay.rama" target="_blank" rel="noopener noreferrer" className="border border-primary-foreground/20 text-primary-foreground px-6 py-3 text-xs font-semibold hover:bg-primary-foreground/10 transition flex items-center gap-2 tracking-wider uppercase">
          <Instagram size={14} /> Follow
        </a>
      </motion.div>

      {/* ── Google Maps Location ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-20 max-w-4xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="text-gold" size={22} />
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-primary-foreground/40 font-body mb-0.5">Find Us Here</p>
            <h3 className="font-display text-2xl font-bold text-primary-foreground">Our Location</h3>
          </div>
        </div>

        <div className="border border-primary-foreground/10 overflow-hidden" style={{ borderRadius: 0 }}>
          {/* Google Maps Embed — Hanumanthavaka Junction, Visakhapatnam */}
          <iframe
            title="VR Tours & Travels Location"
            src="https://maps.google.com/maps?q=17.7726,83.3175&z=17&output=embed"
            width="100%"
            height="380"
            style={{ border: 0, display: "block", filter: "invert(90%) hue-rotate(180deg) saturate(0.8)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-primary-foreground/50 text-sm font-body flex items-center gap-2">
            <MapPin size={14} className="text-gold shrink-0" />
            Visalakshi Nagar, Hanumanthavaka Junction, Visakhapatnam – 530040
          </p>
          <a
            href="https://maps.app.goo.gl/RB5rkAPaj6aXWESg6?g_st=aw"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 border border-gold/40 text-gold px-5 py-2 text-xs font-semibold hover:bg-gold hover:text-foreground transition tracking-wider uppercase"
          >
            Open in Google Maps
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Contact;
