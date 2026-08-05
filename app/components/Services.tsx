import { Search, Home, TrendingUp, Paintbrush } from "lucide-react";
import "./loader.css";

const services = [
  {
    icon: Search,
    title: "Property Buying",
    description: "Discover off-market masterpieces and exclusive listings tailored to your exact specifications.",
  },
  {
    icon: Home,
    title: "Property Selling",
    description: "Strategic global marketing campaigns to position your property to the world's most affluent buyers.",
  },
  {
    icon: TrendingUp,
    title: "Investment",
    description: "Data-driven insights into high-yield luxury real estate markets for portfolio diversification.",
  },
  {
    icon: Paintbrush,
    title: "Interior Design",
    description: "Access to award-winning designers to curate bespoke living spaces that reflect your vision.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-[#111111] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20 relative z-10">
          <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-widest mb-4">
            Bespoke <span className="text-gold">Services</span>
          </h2>
          <p className="text-gray max-w-2xl mx-auto font-light">
            A comprehensive suite of luxury real estate services designed to exceed the expectations of the world's most demanding clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative h-full"
              >
                {/* Radial Glow on Hover */}
                <div className="absolute inset-0 bg-gold/20 blur-[60px] opacity-0 group-hover:opacity-100 rounded-full transition-opacity duration-700 pointer-events-none" />
                
                {/* Card Content */}
                <div className="relative glass h-full p-10 rounded-sm border-t-2 border-transparent group-hover:border-gold transition-colors duration-500 flex flex-col items-center text-center">
                  
                  {/* Icon Container with Loader Effect */}
                  <div 
                    className="loader mb-8 mx-auto flex items-center justify-center" 
                    style={{ '--size': '84px', width: '84px', height: '84px' } as React.CSSProperties}
                  >
                    <div className="box group-hover:!border-gold/80 transition-colors duration-500"></div>
                    <div className="box group-hover:!border-gold/60 transition-colors duration-500"></div>
                    <div className="box group-hover:!border-gold/40 transition-colors duration-500"></div>
                    <div className="box group-hover:!border-gold/20 transition-colors duration-500"></div>
                    <div className="box group-hover:!bg-gold/10 transition-colors duration-500"></div>
                    
                    {/* Foolproof absolute centering */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[100]">
                      <Icon 
                        size={24} 
                        className="text-white group-hover:text-gold group-hover:scale-110 transition-all duration-500 relative z-[100]" 
                      />
                    </div>
                  </div>

                  <h3 className="font-bebas text-3xl text-white tracking-wider mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray/80 font-light text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
