import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Bath, Maximize, ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { properties } from "../data/properties";

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      <div className="pt-32 pb-16 bg-black">
        <div className="container mx-auto px-6 md:px-12">
          <Link href="/" className="inline-flex items-center gap-2 text-gray hover:text-gold transition-colors mb-8 uppercase tracking-widest text-sm">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="font-bebas text-5xl md:text-7xl text-white tracking-widest mb-4">
            Exclusive <span className="text-gold">Collections</span>
          </h1>
          <p className="text-gray max-w-2xl font-light text-lg">
            A curated portfolio of the world's most exceptional properties. From penthouses in the sky to sprawling private estates.
          </p>
        </div>
      </div>

      <section className="pb-32 bg-black">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <Link href={`/collections/${property.id}`} key={property.id}>
                <div className="group relative h-[600px] overflow-hidden rounded-md cursor-pointer border border-white/5 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,169,95,0.15)] transition-all duration-500">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

      <Footer />
    </main>
  );
}
