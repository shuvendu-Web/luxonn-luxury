"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { properties } from "../data/properties";

gsap.registerPlugin(ScrollTrigger);

const showcase = properties.slice(3, 7);


export default function PropertyShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !scrollRef.current) return;

    const ctx = gsap.context(() => {
      const scrollContainer = scrollRef.current;
      
      // Calculate how far to scroll left
      const scrollWidth = scrollContainer ? scrollContainer.scrollWidth - window.innerWidth : 0;

      gsap.to(scrollContainer, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          // invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="h-screen bg-black overflow-hidden flex flex-col justify-center relative pt-20">
      
      <div className="absolute top-12 left-6 md:left-12 z-10 mix-blend-difference">
        <h2 className="font-bebas text-5xl md:text-8xl text-white tracking-widest leading-none">
          Exclusive <br /> <span className="text-gold">Showcase</span>
        </h2>
      </div>

      <div ref={scrollRef} className="flex gap-8 px-6 md:px-12 w-[300vw] lg:w-[250vw]">
        {showcase.map((property, i) => (
          <Link href={`/collections/${property.id}`} key={property.id} className="flex-shrink-0">
            <div 
              className="relative w-[80vw] md:w-[60vw] lg:w-[45vw] h-[600px] group overflow-hidden rounded-sm cursor-pointer"
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <Image
                src={property.image}
                alt={property.title}
                fill
                sizes="(max-width: 768px) 80vw, (max-width: 1024px) 60vw, 45vw"
                className="object-cover scale-[1.05] group-hover:scale-100 transition-transform duration-1000 ease-out"
              />
              <div className="absolute bottom-8 left-8 z-20 glass px-6 py-4 rounded-md translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="font-bebas text-3xl text-white tracking-wider">{property.title}</h3>
                <p className="text-gold tracking-widest uppercase text-sm">{property.location}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
