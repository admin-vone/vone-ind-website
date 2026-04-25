import React, { createContext, useContext, useState } from "react";

const SectionContext = createContext({
  activeSection: "home",
  setActiveSection: () => {},
  scrolled: false,
  setScrolled: () => {},
});

export const pathToSectionId = {
  "/": "home",
  "/home": "home",
  "/about": "about",
  "/products": "products",
  "/services": "services",
  "/news": "news",
  "/careers": "careers",
  "/contact": "contact",
};

export function SectionProvider({ children }) {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  return (
    <SectionContext.Provider
      value={{ activeSection, setActiveSection, scrolled, setScrolled }}
    >
      {children}
    </SectionContext.Provider>
  );
}

export function useSection() {
  const ctx = useContext(SectionContext);
  return ctx;
}
