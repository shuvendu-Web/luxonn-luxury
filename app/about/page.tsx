import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "About Us | Luxonn Real Estate",
  description: "Discover the heritage and vision behind Luxonn Real Estate.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black flex flex-col">
      <Navbar />

      <div className="flex-grow pt-40 pb-24">
        <div className="container mx-auto px-6 md:px-12">
          
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            
            {/* Left: Image */}
            <div className="w-full lg:w-1/2 relative h-[500px] lg:h-[700px] rounded-xl overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop"
                alt="Luxonn Heritage"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>

            {/* Right: Content */}
            <div className="w-full lg:w-1/2 flex flex-col">
              <h1 className="font-bebas text-5xl md:text-7xl text-white tracking-widest leading-none mb-6">
                Our <span className="text-gold">Heritage</span>
              </h1>
              
              <div className="h-1 w-24 bg-gold mb-10"></div>
              
              <p className="text-white/70 font-light leading-relaxed text-lg mb-8">
                Founded on the principles of absolute exclusivity and unparalleled architectural brilliance, Luxonn has redefined the luxury real estate market for over two decades. We don't just sell properties; we curate generational estates for the world's most discerning clientele.
              </p>
              
              <p className="text-white/70 font-light leading-relaxed text-lg mb-12">
                Our portfolio represents the pinnacle of human craftsmanship, situated in the most coveted locations across the globe. From sweeping Beverly Hills compounds to ultra-modern penthouses in Dubai, every Luxonn property is a masterpiece.
              </p>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bebas text-4xl text-gold tracking-widest mb-2">$5B+</h3>
                  <p className="text-white/50 text-sm uppercase tracking-widest">Global Sales</p>
                </div>
                <div>
                  <h3 className="font-bebas text-4xl text-gold tracking-widest mb-2">250+</h3>
                  <p className="text-white/50 text-sm uppercase tracking-widest">Estates Curated</p>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </div>

      <Footer />
    </main>
  );
}
