"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Image Parallax
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          y: "20%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Text Reveal
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 bg-black text-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Left: Image with Parallax */}
          <div className="w-full lg:w-1/2 h-[700px] relative overflow-hidden rounded-md border border-white/10 group">
            <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-700" />
            <Image
              ref={imageRef}
              src="/about-us.png"
              alt="Luxury Architecture"
              fill
              className="object-cover scale-[1.2]"
            />
            
            <div className="absolute bottom-8 left-8 z-20 glass px-6 py-4 rounded-md flex flex-col gap-2">
              <Image src="/logo.png" alt="Luxonn Logo" width={120} height={30} className="w-auto h-6 object-contain" />
              <p className="text-xs uppercase tracking-widest text-white/80">Est. 1999</p>
            </div>
          </div>

          {/* Right: Content */}
          <div ref={textRef} className="w-full lg:w-1/2">
            <p className="text-gold tracking-[0.3em] uppercase text-sm mb-4">The Luxonn Difference</p>
            <h2 className="font-bebas text-5xl md:text-7xl lg:text-8xl tracking-widest leading-[0.9] mb-8">
              ARCHITECTURAL <br />
              <span className="text-white/50">MASTERPIECES</span>
            </h2>
            
            <div className="space-y-6 text-gray font-light text-lg mb-12 max-w-xl">
              <p>
                We don't just sell real estate; we curate living experiences. For over two decades, Luxonn has been the preeminent name in ultra-luxury real estate, representing the most significant properties worldwide.
              </p>
              <p>
                Our discreet and bespoke approach ensures our discerning clientele receive unparalleled service, whether acquiring a private island retreat or a penthouse in the sky.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <p className="font-bebas text-4xl md:text-5xl text-gold tracking-widest mb-1">25+</p>
                <p className="text-xs uppercase tracking-widest text-gray">Years of Excellence</p>
              </div>
              <div>
                <p className="font-bebas text-4xl md:text-5xl text-gold tracking-widest mb-1">$4B+</p>
                <p className="text-xs uppercase tracking-widest text-gray">Global Sales</p>
              </div>
              <div>
                <p className="font-bebas text-4xl md:text-5xl text-gold tracking-widest mb-1">12</p>
                <p className="text-xs uppercase tracking-widest text-gray">Global Locations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
