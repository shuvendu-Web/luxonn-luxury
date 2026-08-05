"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const lenis = useLenis();

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      className={`fixed bottom-8 right-8 z-[999] transition-all duration-500 transform ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0 pointer-events-none"
      }`}
    >
      <button
        onClick={scrollToTop}
        className="scroll-top-btn group flex items-center justify-center w-14 h-14 rounded-full relative overflow-hidden bg-black/50 backdrop-blur-md"
        aria-label="Scroll to top"
      >
        <div className="absolute inset-0 spin-border"></div>
        <div className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center z-10 transition-colors group-hover:bg-[#111]">
          <ArrowUp size={24} className="text-gold group-hover:-translate-y-1 transition-transform duration-300" />
        </div>
      </button>
    </div>
  );
}
