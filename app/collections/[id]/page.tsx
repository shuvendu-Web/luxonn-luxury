"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  DoorOpen, 
  Waves, 
  Car, 
  TreePine, 
  Sun,
  Calendar,
  X
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { properties } from "../../data/properties";
import { useNotification } from "../../context/NotificationContext";

// The new Animated Input component for the Uiverse floating label effect
const AnimatedInput = ({ label, type = "text", required = true, isTextarea = false, name }: { label: string, type?: string, required?: boolean, isTextarea?: boolean, name?: string }) => {
  const [inputType, setInputType] = useState(type === "date" || type === "time" ? "text" : type);
  const inputName = name || label.toLowerCase().replace(/ /g, "_");

  return (
    <div className="form-control">
      {isTextarea ? (
        <textarea name={inputName} required={required} rows={1} className="resize-none overflow-hidden" placeholder=" "></textarea>
      ) : (
        <input 
          name={inputName}
          type={inputType} 
          required={required} 
          onFocus={() => {
            if (type === "date" || type === "time") setInputType(type);
          }}
          onBlur={(e) => {
            if ((type === "date" || type === "time") && !e.target.value) {
              setInputType("text");
            }
          }}
          className="[color-scheme:dark]"
        />
      )}
      <label>
        {label.split("").map((char, index) => (
          <span 
            key={index} 
            style={{ transitionDelay: `${index * 30}ms` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </label>
    </div>
  );
};


export default function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = React.use(params);
  const property = properties.find((p) => p.id.toString() === unwrappedParams.id);
  const router = useRouter();

  if (!property) {
    notFound();
  }

  const [selectedImage, setSelectedImage] = useState(property.images[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { incrementNotification } = useNotification();

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchParams = new URLSearchParams();
    
    formData.forEach((value, key) => {
      searchParams.append(key, value.toString());
    });
    searchParams.append("property", property.title);
    
    setIsModalOpen(false);
    incrementNotification();
    router.push(`/thank-you?${searchParams.toString()}`);
  };

  return (
    <main className="min-h-screen bg-black flex flex-col">
      <Navbar />

      <div className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-6 md:px-12">
          
          <Link href="/collections" className="inline-flex items-center gap-2 text-white/60 hover:text-gold transition-colors mb-8 uppercase tracking-widest text-sm">
            <ArrowLeft size={16} /> Back to Collections
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Side: Gallery */}
            <div className="flex flex-col gap-4">
              {/* Main Image */}
              <div className="relative w-full h-[500px] lg:h-[700px] rounded-xl overflow-hidden border border-white/10 bg-white/5">
                <Image
                  src={selectedImage}
                  alt={property.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-opacity duration-500"
                  priority
                />
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-4">
                {property.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`relative h-24 lg:h-32 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === img ? "border-gold opacity-100" : "border-transparent opacity-50 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${property.title} view ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 25vw, 12vw"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side: Details */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="text-gold" size={20} />
                <span className="text-lg tracking-widest text-white/80 uppercase font-light">{property.location}</span>
              </div>
              
              <h1 className="font-bebas text-5xl md:text-7xl text-white tracking-widest leading-none mb-6">
                {property.title}
              </h1>
              
              <p className="text-gold font-bebas text-4xl tracking-widest mb-10 pb-10 border-b border-white/10">
                {property.price}
              </p>

              <h3 className="font-bebas text-2xl text-white tracking-widest mb-6">
                Property <span className="text-gold">Features</span>
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                <div className="flex flex-col gap-1">
                  <Bed className="text-gold mb-1" size={24} />
                  <span className="text-white font-medium">{property.beds}</span>
                  <span className="text-white/50 text-xs uppercase tracking-widest">Beds</span>
                </div>
                <div className="flex flex-col gap-1">
                  <Bath className="text-gold mb-1" size={24} />
                  <span className="text-white font-medium">{property.baths}</span>
                  <span className="text-white/50 text-xs uppercase tracking-widest">Baths</span>
                </div>
                <div className="flex flex-col gap-1">
                  <DoorOpen className="text-gold mb-1" size={24} />
                  <span className="text-white font-medium">{property.rooms}</span>
                  <span className="text-white/50 text-xs uppercase tracking-widest">Rooms</span>
                </div>
                <div className="flex flex-col gap-1">
                  <Maximize className="text-gold mb-1" size={24} />
                  <span className="text-white font-medium">{property.sqft}</span>
                  <span className="text-white/50 text-xs uppercase tracking-widest">Sqft</span>
                </div>
                <div className="flex flex-col gap-1">
                  <Car className="text-gold mb-1" size={24} />
                  <span className="text-white font-medium">{property.garage}</span>
                  <span className="text-white/50 text-xs uppercase tracking-widest">Garage</span>
                </div>
                <div className="flex flex-col gap-1">
                  <Waves className={property.pool ? "text-gold mb-1" : "text-white/20 mb-1"} size={24} />
                  <span className={property.pool ? "text-white font-medium" : "text-white/20 font-medium"}>{property.pool ? "Yes" : "No"}</span>
                  <span className="text-white/50 text-xs uppercase tracking-widest">Pool</span>
                </div>
                <div className="flex flex-col gap-1">
                  <TreePine className={property.garden ? "text-gold mb-1" : "text-white/20 mb-1"} size={24} />
                  <span className={property.garden ? "text-white font-medium" : "text-white/20 font-medium"}>{property.garden ? "Yes" : "No"}</span>
                  <span className="text-white/50 text-xs uppercase tracking-widest">Garden</span>
                </div>
                <div className="flex flex-col gap-1">
                  <Sun className={property.balcony ? "text-gold mb-1" : "text-white/20 mb-1"} size={24} />
                  <span className={property.balcony ? "text-white font-medium" : "text-white/20 font-medium"}>{property.balcony ? "Yes" : "No"}</span>
                  <span className="text-white/50 text-xs uppercase tracking-widest">Balcony</span>
                </div>
              </div>

              <div className="mb-12">
                <h3 className="font-bebas text-2xl text-white tracking-widest mb-4">
                  About this <span className="text-gold">Property</span>
                </h3>
                <p className="text-white/70 font-light leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>

              <button 
                onClick={() => setIsModalOpen(true)}
                className="hero-button group w-full mt-4"
              >
                <div className="blob1 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="inner font-bebas tracking-widest text-2xl uppercase w-full flex items-center justify-center">
                  <span className="relative z-10">Schedule a Viewing</span>
                  <Calendar size={24} className="relative z-10 ml-4 group-hover:scale-110 transition-transform" />
                </div>
              </button>
            </div>
            
          </div>
        </div>
      </div>

      <Footer />

      {/* Scheduling Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="min-h-screen px-4 text-center">
            
            {/* Background overlay */}
            <div 
              className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
              onClick={() => setIsModalOpen(false)}
            ></div>

            {/* This element tricks the browser into centering the modal contents. */}
            <span className="inline-block h-screen align-middle" aria-hidden="true">&#8203;</span>
            
            {/* Modal Box */}
            <div className="inline-block w-full max-w-2xl p-6 sm:p-12 my-8 text-left align-middle transition-all transform bg-[#0a0a0a] border border-white/10 rounded-xl relative z-10 shadow-2xl shadow-gold/5">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/50 hover:text-gold transition-colors z-20"
              >
                <X size={24} />
              </button>
              
              <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-widest mb-2 mt-4 sm:mt-0">Schedule a Viewing</h2>
              <p className="text-white/60 font-light mb-8">
                Arrange a private tour of {property.title}. Fill out the form below and one of our agents will contact you shortly to confirm your appointment.
              </p>

              <form className="flex flex-col gap-6" onSubmit={handleFormSubmit}>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  <AnimatedInput label="Full Name" name="name" />
                  <AnimatedInput label="Phone Number" type="tel" name="phone" />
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
    </main>
  );
}
