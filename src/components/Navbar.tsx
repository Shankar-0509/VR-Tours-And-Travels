import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import VRLogo from "./VRLogo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Tours", href: "#tours" },
    { label: "Temples", href: "#temples" },
    { label: "Rentals", href: "#rentals" },
    { label: "Book", href: "#book" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-foreground/95 backdrop-blur-lg py-2" : "bg-transparent py-4"}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <VRLogo className="w-9 h-9" />
          <div className="hidden sm:block">
            <span className="font-display text-lg font-bold text-primary-foreground leading-none">VR Tours</span>
            <p className="text-[10px] text-primary-foreground/50 tracking-widest uppercase">& Travels</p>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-xs font-medium text-primary-foreground/70 hover:text-gold transition-colors tracking-widest uppercase">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a href="tel:7659987391" className="hidden md:flex items-center gap-2 border border-gold/40 text-gold px-5 py-2 text-xs font-semibold hover:bg-gold hover:text-accent-foreground transition-all tracking-wider uppercase">
            <Phone size={13} /> Call Now
          </a>
          <button className="lg:hidden text-primary-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-foreground/98 backdrop-blur-lg border-t border-primary-foreground/5 px-4 pb-6 pt-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setIsOpen(false)} className="block py-3 text-primary-foreground/70 hover:text-gold transition-colors text-sm tracking-wider uppercase">
              {l.label}
            </a>
          ))}
          <a href="tel:7659987391" className="flex items-center justify-center gap-2 border border-gold/40 text-gold px-4 py-2.5 text-xs font-semibold mt-3 tracking-wider uppercase">
            <Phone size={13} /> Call Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
