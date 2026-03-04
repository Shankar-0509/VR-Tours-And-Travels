import { createContext, useContext, useState, ReactNode } from "react";

interface BookingContextType {
  selectedPackage: string;
  setSelectedPackage: (pkg: string) => void;
}

const BookingContext = createContext<BookingContextType>({
  selectedPackage: "",
  setSelectedPackage: () => {},
});

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [selectedPackage, setSelectedPackage] = useState("");
  return (
    <BookingContext.Provider value={{ selectedPackage, setSelectedPackage }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
