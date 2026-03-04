import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TourPackages from "@/components/TourPackages";
import TemplePackages from "@/components/TemplePackages";
import CarRentals from "@/components/CarRentals";
import BookingForm from "@/components/BookingForm";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { BookingProvider } from "@/context/BookingContext";

const Index = () => (
  <BookingProvider>
    <Navbar />
    <Hero />
    <About />
    <TourPackages />
    <TemplePackages />
    <CarRentals />
    <BookingForm />
    <Contact />
    <Footer />
    <WhatsAppButton />
  </BookingProvider>
);

export default Index;
