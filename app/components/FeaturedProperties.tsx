"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Bed, Bath, Maximize } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

import { properties } from "../data/properties";

const featured = properties.slice(0, 3);

export default function FeaturedProperties() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="properties" ref={sectionRef} className="py-32 bg-black">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-widest mb-4">
              Featured <span className="text-gold">Properties</span>
            </h2>
            <p className="text-gray max-w-xl font-light">
              Explore our handpicked selection of the world's most prestigious and exclusive real estate listings.
            </p>
          </div>
          <Link href="/collections" className="mt-8 md:mt-0 uppercase tracking-widest text-sm border-b border-gold text-gold hover:text-white hover:border-white transition-colors duration-300 pb-1">
            View All Collection
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((property, index) => (
            <Link href={`/collections/${property.id}`} key={property.id}>
              <div
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                className="group relative h-[600px] overflow-hidden rounded-md cursor-pointer border border-white/5 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,169,95,0.15)] transition-all duration-500"
              >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                    <MapPin size={14} className="text-gold" />
                    <span className="text-xs tracking-widest text-white uppercase">{property.location}</span>
                  </div>
                </div>

                <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <h3 className="font-bebas text-4xl text-white tracking-wider mb-2">
                    {property.title}
                  </h3>
                  <p className="text-gold font-medium tracking-wider mb-6 text-xl">
                    {property.price}
                  </p>

                  {/* Info Box that slides up/fades in slightly more */}
                  <div className="flex gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 pt-6 border-t border-white/20">
                    <div className="flex items-center gap-2 text-white/80">
                      <Bed size={18} />
                      <span className="text-sm">{property.beds}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80">
                      <Bath size={18} />
                      <span className="text-sm">{property.baths}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80">
                      <Maximize size={18} />
                      <span className="text-sm">{property.sqft}</span>
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
