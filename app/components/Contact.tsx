"use client";

import Image from "next/image";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useNotification } from "../context/NotificationContext";

const AnimatedInput = ({ id, type = "text", label, required = true }: { id: string, type?: string, label: string, required?: boolean }) => (
  <div className="form-control w-full mb-10">
    <input type={type} id={id} name={id} required={required} />
    <label htmlFor={id}>
      {label.split("").map((char, index) => (
        <span key={index} style={{ transitionDelay: `${index * 50}ms` }}>
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </label>
  </div>
);

const AnimatedTextarea = ({ id, label, required = true }: { id: string, label: string, required?: boolean }) => (
  <div className="form-control w-full mb-10">
    <textarea id={id} name={id} required={required} rows={4} className="resize-none bg-transparent border-0 border-b-2 border-white/10 text-white w-full py-4 text-lg focus:outline-none focus:border-gold" />
    <label htmlFor={id}>
      {label.split("").map((char, index) => (
        <span key={index} style={{ transitionDelay: `${index * 50}ms` }}>
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </label>
  </div>
);

export default function Contact() {
  const router = useRouter();
  const { incrementNotification } = useNotification();

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name")?.toString() || "",
      email: formData.get("email")?.toString() || "",
      phone: formData.get("phone")?.toString() || "",
      date: formData.get("date")?.toString() || "",
      time: formData.get("time")?.toString() || "",
      message: formData.get("message")?.toString() || "",
      property: "General Inquiry via Contact Page",
    };

    const searchParams = new URLSearchParams(data);
    incrementNotification();
    router.push(`/thank-you?${searchParams.toString()}`);
  };

  return (
    <section id="contact" className="py-32 bg-[#111111] relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left: Info & Map */}
          <div className="w-full lg:w-1/2">
            <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-widest mb-4">
              Private <span className="text-gold">Consultation</span>
            </h2>
            <p className="text-gray mb-12 font-light max-w-md">
              Connect with our dedicated global advisory team to discuss your real estate portfolio requirements.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4 text-white hover:text-gold transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-black/50">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-bebas tracking-widest text-xl">Headquarters</p>
                  <p className="text-sm font-light text-gray">432 Park Avenue, New York, NY 10022</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-white hover:text-gold transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-black/50">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-bebas tracking-widest text-xl">Direct Line</p>
                  <p className="text-sm font-light text-gray">+1 (212) 555-0198</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-white hover:text-gold transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-black/50">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="font-bebas tracking-widest text-xl">Email</p>
                  <p className="text-sm font-light text-gray">advisory@luxonn.com</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 rounded-md overflow-hidden relative group cursor-pointer border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                alt="Map"
                fill
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-in-out"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500" />
            </div>
          </div>

          {/* Right: Form */}
          <div className="w-full lg:w-1/2">
            <div className="glass p-8 md:p-12 rounded-md">
              <h3 className="font-bebas text-3xl text-white tracking-widest mb-8">Send an Inquiry</h3>
              <form onSubmit={handleFormSubmit}>
                <AnimatedInput id="name" label="Full Name" />
                <AnimatedInput id="email" type="email" label="Email" />
                <AnimatedInput id="phone" label="Phone" />
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 w-full">
                  <div className="flex-1">
                    <AnimatedInput id="date" type="date" label="Perfect Date" />
                  </div>
                  <div className="flex-1">
                    <AnimatedInput id="time" type="time" label="Perfect Time" />
                  </div>
                </div>
                <AnimatedTextarea id="message" label="Your Message" />

                <button 
                  type="submit"
                  className="hero-button group inline-block w-full mt-12"
                >
                  <div className="blob1 group-hover:scale-110 transition-transform duration-500" style={{ width: '100%' }}></div>
                  <div className="inner font-bebas tracking-widest text-xl uppercase flex items-center justify-center gap-3 w-full">
                    <span className="relative z-10">Submit Inquiry</span>
                    <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
