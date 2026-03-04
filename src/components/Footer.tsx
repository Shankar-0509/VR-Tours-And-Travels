import VRLogo from "./VRLogo";

const Footer = () => (
  <footer className="bg-foreground border-t border-primary-foreground/5 py-8">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <VRLogo className="w-8 h-8" />
        <span className="text-primary-foreground/50 text-xs font-body tracking-widest uppercase">VR Tours & Travels</span>
      </div>
      <p className="text-primary-foreground/30 text-xs font-body">© 2025 VR Tours & Travels. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
