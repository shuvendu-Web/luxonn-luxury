"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play } from "lucide-react";
import "./loader.css";

gsap.registerPlugin(ScrollTrigger);

export default function VideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      // Scroll animation (scale down and round corners)
      gsap.to(wrapperRef.current, {
        scale: 0.9,
        borderRadius: "2rem",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-black">
      <div className="container mx-auto px-4 md:px-6 h-[90vh]">
        <div ref={wrapperRef} className="relative w-full h-full overflow-hidden flex items-center justify-center">
          
          <Image
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"
            alt="Cinematic Video Preview"
            fill
            className="object-cover"
          />
          
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-10" />

          <div className="loader cursor-pointer z-20 scale-[0.6] md:scale-75 lg:scale-100">
            <div className="box"></div>
            <div className="box"></div>
            <div className="box"></div>
            <div className="box"></div>
            <div className="box"></div>
            <div className="logo ml-2 flex items-center justify-center pointer-events-none z-[100]">
              <Play className="animated-fill w-16 h-16 ml-3 fill-[var(--logo-color)] text-transparent stroke-none relative z-[100]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
