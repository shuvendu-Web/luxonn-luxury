"use client";

import { useState, useEffect, useRef } from "react";
import { Bell, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { useNotification } from "../context/NotificationContext";
import Image from "next/image";

const AnimatedInput = ({ id, type = "text", label, required = true, name, isTextarea = false }: { id?: string, type?: string, label: string, required?: boolean, name?: string, isTextarea?: boolean }) => (
  <div className="form-control">
    {isTextarea ? (
      <textarea id={id || name} name={name || id} required={required} rows={4} className="resize-none" />
    ) : (
      <input type={type} id={id || name} name={name || id} required={required} />
    )}
    <label htmlFor={id || name}>
      {label.split("").map((char, index) => (
        <span
          key={index}
          style={{ transitionDelay: `${index * 50}ms` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </label>
  </div>
);

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const router = useRouter();
  const { notificationCount, incrementNotification } = useNotification();

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      property: formData.get("property")?.toString() || "General Inquiry",
      name: formData.get("name")?.toString() || "",
      phone: formData.get("phone")?.toString() || "",
      email: formData.get("email")?.toString() || "",
      date: formData.get("date")?.toString() || "",
      time: formData.get("time")?.toString() || "",
      requests: formData.get("requests")?.toString() || "",
    };

    const searchParams = new URLSearchParams(data);
    setIsModalOpen(false);
    incrementNotification();
    router.push(`/thank-you?${searchParams.toString()}`);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
      );
    }
  }, []);

  const scrollTo = (id: string) => {
    if (lenis) {
      lenis.scrollTo(id, { offset: -80 });
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-black/70 backdrop-blur-xl border-b border-white/10 shadow-lg py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <div 
            className="cursor-pointer"
            onClick={() => scrollTo("#home")}
          >
            <Image src="/logo.png" alt="Luxonn Logo" width={160} height={40} className="w-auto h-8 md:h-10 object-contain" />
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {["Home", "Properties", "About", "Services", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => {
                  if (item === "Home") {
                    router.push("/");
                  } else if (item === "Properties" || item === "Services") {
                    router.push("/collections");
                  } else if (item === "About") {
                    router.push("/about");
                  } else if (item === "Contact") {
                    router.push("/contact");
                  }
                }}
                className="text-sm uppercase tracking-widest hover:text-gold transition-colors duration-300"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <button className="hidden md:flex p-2 hover:text-gold transition-colors duration-300 relative">
              <Bell size={20} />
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1.5 flex h-2 w-2 items-center justify-center rounded-full bg-red-500"></span>
              )}
            </button>
            
            <button 
            onClick={() => setIsModalOpen(true)}
            className="nav-btn hidden md:flex"
          >
            <strong>Book Viewing</strong>
            <div id="nav-container-stars">
              <div id="nav-stars"></div>
            </div>

            <div id="nav-glow">
              <div className="nav-circle"></div>
              <div className="nav-circle"></div>
            </div>
          </button>
            
            <button className="md:hidden">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Scheduling Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] overflow-y-auto font-sans">
          <div className="min-h-screen px-4 text-center">
            
            <div 
              className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
              onClick={() => setIsModalOpen(false)}
            ></div>

            <span className="inline-block h-screen align-middle" aria-hidden="true">&#8203;</span>
            
            <div className="inline-block w-full max-w-2xl p-6 sm:p-12 my-8 text-left align-middle transition-all transform bg-[#0a0a0a] border border-white/10 rounded-xl relative z-10 shadow-2xl shadow-gold/5">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/50 hover:text-gold transition-colors z-20"
              >
                <X size={24} />
              </button>
              
              <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-widest mb-2 mt-4 sm:mt-0">Schedule a Viewing</h2>
              <p className="text-white/60 font-light mb-8">
                Arrange a private consultation. Fill out the form below and one of our elite agents will contact you shortly to confirm your appointment.
              </p>

              <form className="flex flex-col gap-6" onSubmit={handleFormSubmit}>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  <AnimatedInput label="Full Name" name="name" />
                  <AnimatedInput label="Phone Number" type="text" name="phone" />
                </div>

                <AnimatedInput label="Email Address" type="email" name="email" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  <AnimatedInput label="Preferred Date" type="date" name="date" />
                  <AnimatedInput label="Preferred Time" type="time" name="time" />
                </div>

                <AnimatedInput label="Additional Requests" isTextarea={true} required={false} name="requests" />

                <button type="submit" className="contact-button w-full mt-4 justify-center">
                  <span className="dots_border"></span>
                  <span className="text_button font-bebas tracking-widest uppercase !text-2xl text-center">Confirm Appointment</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
