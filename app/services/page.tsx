import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeaturedProperties from "../components/FeaturedProperties";
import { Building2, Key, LineChart, ShieldCheck, Gem, Globe2 } from "lucide-react";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 md:px-12 bg-black border-b border-white/10">
        <div className="container mx-auto text-center">
          <h1 className="font-bebas text-6xl md:text-8xl tracking-widest text-white mb-6 uppercase">
            Our <span className="text-gold">Services</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Elevating the standard of luxury real estate. We offer a comprehensive suite of bespoke services tailored to the world's most discerning clientele.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 md:px-12 bg-black">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            
            <div className="border border-white/10 p-10 hover:border-gold transition-colors duration-500 group flex flex-col items-center text-center">
              <Gem className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500" size={48} />
              <h3 className="font-bebas text-3xl tracking-widest text-white mb-4">Luxury Acquisitions</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Access off-market masterpieces and secure the most coveted properties worldwide with our discreet acquisition services.
              </p>
            </div>

            <div className="border border-white/10 p-10 hover:border-gold transition-colors duration-500 group flex flex-col items-center text-center">
              <Building2 className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500" size={48} />
              <h3 className="font-bebas text-3xl tracking-widest text-white mb-4">Bespoke Sales</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Unrivaled global marketing strategies designed to position your estate in front of highly qualified international buyers.
              </p>
            </div>

            <div className="border border-white/10 p-10 hover:border-gold transition-colors duration-500 group flex flex-col items-center text-center">
              <Key className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500" size={48} />
              <h3 className="font-bebas text-3xl tracking-widest text-white mb-4">Property Management</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Comprehensive, white-glove estate management ensuring your investment is meticulously maintained year-round.
              </p>
            </div>

            <div className="border border-white/10 p-10 hover:border-gold transition-colors duration-500 group flex flex-col items-center text-center">
              <LineChart className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500" size={48} />
              <h3 className="font-bebas text-3xl tracking-widest text-white mb-4">Market Analysis</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Data-driven insights and proprietary market intelligence to optimize your real estate investment portfolio.
              </p>
            </div>

            <div className="border border-white/10 p-10 hover:border-gold transition-colors duration-500 group flex flex-col items-center text-center">
              <ShieldCheck className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500" size={48} />
              <h3 className="font-bebas text-3xl tracking-widest text-white mb-4">Legal & Advisory</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Expert navigation of complex international real estate law, taxation, and specialized ownership structures.
              </p>
            </div>

            <div className="border border-white/10 p-10 hover:border-gold transition-colors duration-500 group flex flex-col items-center text-center">
              <Globe2 className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500" size={48} />
              <h3 className="font-bebas text-3xl tracking-widest text-white mb-4">Relocation Services</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Seamless transition services for ultra-high-net-worth individuals relocating globally, from logistics to lifestyle curation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Properties Showcase (with built-in routing to details) */}
      <div className="border-t border-white/10">
        <FeaturedProperties />
      </div>

      <Footer />
    </main>
  );
}
