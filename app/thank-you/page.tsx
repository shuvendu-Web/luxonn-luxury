"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ThankYouContent() {
  const searchParams = useSearchParams();
  
  const property = searchParams.get("property") || "Luxury Estate";
  const name = searchParams.get("name") || "";
  const phone = searchParams.get("phone") || "";
  const email = searchParams.get("email") || "";
  const date = searchParams.get("date") || "";
  const time = searchParams.get("time") || "";
  const requests = searchParams.get("requests") || "None";

  return (
    <div className="container mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center relative z-10">
      <CheckCircle2 className="text-gold mb-6" size={64} />
      <h1 className="font-bebas text-5xl md:text-7xl tracking-widest text-white mb-4 uppercase">
        Request <span className="text-gold">Received</span>
      </h1>
      <p className="text-white/70 max-w-2xl mx-auto text-lg font-light leading-relaxed mb-12">
        Thank you, {name || "Guest"}. Your viewing request for {property} has been successfully submitted. One of our elite agents will contact you shortly to confirm your appointment.
      </p>

      <div className="bg-white/5 border border-white/10 rounded-xl p-8 max-w-xl w-full text-left mb-12 backdrop-blur-sm">
        <h3 className="font-bebas text-2xl tracking-widest text-gold mb-6 border-b border-white/10 pb-4">
          Appointment Details
        </h3>
        
        <div className="flex flex-col gap-4">
          <div className="flex justify-between border-b border-white/5 pb-2 gap-4">
            <span className="text-white/50 font-light uppercase tracking-widest text-xs flex-shrink-0">Property</span>
            <span className="text-white text-right truncate">{property}</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2 gap-4">
            <span className="text-white/50 font-light uppercase tracking-widest text-xs flex-shrink-0">Name</span>
            <span className="text-white text-right truncate">{name}</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2 gap-4">
            <span className="text-white/50 font-light uppercase tracking-widest text-xs flex-shrink-0">Phone</span>
            <span className="text-white text-right truncate">{phone}</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2 gap-4">
            <span className="text-white/50 font-light uppercase tracking-widest text-xs flex-shrink-0">Email</span>
            <span className="text-white text-right truncate">{email}</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2 gap-4">
            <span className="text-white/50 font-light uppercase tracking-widest text-xs flex-shrink-0">Preferred Date</span>
            <span className="text-white text-right truncate">{date}</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2 gap-4">
            <span className="text-white/50 font-light uppercase tracking-widest text-xs flex-shrink-0">Preferred Time</span>
            <span className="text-white text-right truncate">{time}</span>
          </div>
          <div className="flex flex-col gap-1 mt-2">
            <span className="text-white/50 font-light uppercase tracking-widest text-xs">Additional Requests</span>
            <span className="text-white whitespace-pre-wrap font-light">{requests}</span>
          </div>
        </div>
      </div>

      <Link href="/" className="hero-button group inline-block">
        <div className="blob1 group-hover:scale-110 transition-transform duration-500"></div>
        <div className="inner font-bebas tracking-widest text-xl uppercase flex items-center justify-center gap-3 w-64 mx-auto">
          <ArrowLeft size={20} className="relative z-10 group-hover:-translate-x-1 transition-transform" />
          <span className="relative z-10">Back to Home</span>
        </div>
      </Link>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-black flex flex-col">
      <Navbar />
      
      <section className="flex-grow pt-40 pb-20 flex items-center bg-black relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-gold)_0%,_transparent_50%)] opacity-10"></div>
        
        <Suspense fallback={<div className="text-white/50 mx-auto">Loading details...</div>}>
          <ThankYouContent />
        </Suspense>
      </section>

      <Footer />
    </main>
  );
}
