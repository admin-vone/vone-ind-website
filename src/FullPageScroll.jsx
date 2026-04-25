import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useSection, pathToSectionId } from "./context/SectionContext";
import HomePage from "./HomePage";
import About from "./About";
import Services from "./Services";
import News from "./News";
import Careers from "./Careers";
import Products from "./Products";
import Contact from "./Contact";
import CommonFooter from "./components/CommonFooter";

const SECTION_IDS = ["home", "about", "products", "services", "news", "careers", "contact"];

export default function FullPageScroll() {
  const scrollRef = useRef(null);
  const sectionRefsRef = useRef(null);
  const lastActiveRef = useRef("home");
  const lastScrolledRef = useRef(false);
  const rafRef = useRef(null);
  const location = useLocation();
  const { setActiveSection, setScrolled } = useSection();
  const sectionId = pathToSectionId[location.pathname] || "home";

  // Scroll to the section when route changes
  useEffect(() => {
    if (!scrollRef.current) return;
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [sectionId]);

  // Scroll spy: throttled with rAF, only update state when value changed
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const getSectionElements = () => {
      const cached = sectionRefsRef.current;
      if (cached && cached.length === SECTION_IDS.length) return cached;
      const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
      if (els.length === SECTION_IDS.length) sectionRefsRef.current = els;
      return els;
    };

    const updateSpy = () => {
      rafRef.current = null;
      const sections = getSectionElements();
      if (sections.length === 0) return;
      const scrollTop = container.scrollTop;
      const newScrolled = scrollTop > 50;
      const containerHeight = container.clientHeight;
      const containerCenter = scrollTop + containerHeight / 2;
      let active = "home";
      for (const el of sections) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (top <= containerCenter && bottom >= containerCenter) {
          active = el.id;
          break;
        }
        if (top > containerCenter) break;
        active = el.id;
      }
      if (lastActiveRef.current !== active) {
        lastActiveRef.current = active;
        setActiveSection(active);
      }
      if (lastScrolledRef.current !== newScrolled) {
        lastScrolledRef.current = newScrolled;
        setScrolled(newScrolled);
      }
    };

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(updateSpy);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    updateSpy();
    return () => {
      container.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [setActiveSection, setScrolled]);

  return (
    <div
      ref={scrollRef}
      className="h-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-pt-20 scroll-auto"
      style={{
        scrollSnapType: "y mandatory",
        scrollBehavior: "auto",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <section id="home" className="snap-start min-h-screen w-full">
        <HomePage />
      </section>
      <section id="about" className="snap-start min-h-screen w-full">
        <About />
      </section>
      <section id="products" className="snap-start min-h-screen w-full">
        <Products />
      </section>
      <section id="services" className="snap-start min-h-screen w-full">
        <Services />
      </section>
      <section id="news" className="snap-start min-h-screen w-full">
        <News />
      </section>
      <section id="careers" className="snap-start min-h-screen w-full">
        <Careers />
      </section>
      <section id="contact" className="snap-start min-h-screen w-full">
        <Contact />
      </section>
      <div className="snap-start w-full shrink-0">
        <CommonFooter />
      </div>
    </div>
  );
}
