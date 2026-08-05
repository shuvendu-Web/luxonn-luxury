"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";
import "./testimonial-card.css";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Alexander Pierce",
    role: "CEO, TechVentures",
    content: "The level of discretion and market knowledge provided by Luxonn is unparalleled. They secured an off-market masterpiece that perfectly aligned with my vision.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Eleanor Sterling",
    role: "Art Collector",
    content: "Luxonn doesn't just understand real estate; they understand art, architecture, and the nuance of luxury living. A flawless experience from start to finish.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="testimonials" ref={sectionRef} className="py-32 bg-black relative">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-widest mb-20 text-center">
          Client <span className="text-gold">Testimonials</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {testimonials.map((t, index) => (
            <div
              key={t.id}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="testimonial-card"
            >
              <div className="testimonial-blob"></div>
              <div className="testimonial-bg"></div>
              
              <div className="relative z-10 p-10 lg:p-16 h-full flex flex-col justify-center">
                {/* Large background quote mark */}
                <div className="absolute top-4 left-8 text-[120px] font-bebas text-gold/10 leading-none select-none pointer-events-none">
                  "
                </div>
                
                <div className="relative z-10">
                  <div className="flex gap-1 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-gold fill-gold" />
                    ))}
                  </div>
                  
                  <p className="text-white/90 text-lg md:text-xl font-light italic leading-relaxed mb-10">
                    "{t.content}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden relative border border-white/20">
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        className="object-cover grayscale"
                      />
                    </div>
                    <div>
                      <h4 className="font-bebas text-2xl tracking-widest text-white">{t.name}</h4>
                      <p className="text-gold text-xs uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
