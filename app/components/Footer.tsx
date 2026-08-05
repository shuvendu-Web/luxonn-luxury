import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-8 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="mb-6">
              <Image src="/logo.png" alt="Luxonn Logo" width={160} height={40} className="w-auto h-8 md:h-10 object-contain" />
            </div>
            <p className="text-gray font-light text-sm leading-relaxed max-w-sm">
              The world's premier luxury real estate advisory, representing the most exceptional properties and discerning clientele across the globe.
            </p>
          </div>

          {/* Properties */}
          <div>
            <h4 className="font-bebas tracking-widest text-xl mb-6 text-white">Properties</h4>
            <ul className="space-y-4">
              {['New York', 'Dubai', 'Miami', 'London', 'Monaco'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray text-sm hover:text-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bebas tracking-widest text-xl mb-6 text-white">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Services', 'Our Agents', 'Press', 'Careers'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray text-sm hover:text-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bebas tracking-widest text-xl mb-6 text-white">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-gray text-sm hover:text-gold transition-colors">Instagram</a>
              </li>
              <li>
                <a href="#" className="text-gray text-sm hover:text-gold transition-colors">LinkedIn</a>
              </li>
              <li>
                <a href="#" className="text-gray text-sm hover:text-gold transition-colors">Twitter</a>
              </li>
              <li className="pt-4">
                <p className="text-gold text-sm tracking-widest uppercase">Newsletter</p>
                <div className="flex mt-2">
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="bg-transparent border-b border-white/20 py-2 text-white text-sm focus:outline-none focus:border-gold transition-colors w-full"
                  />
                  <button className="border-b border-white/20 hover:border-gold hover:text-gold transition-colors uppercase tracking-widest text-xs px-2">
                    Join
                  </button>
                </div>
              </li>
            </ul>
          </div>
          
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
          <p className="text-gray text-xs tracking-widest uppercase">
            &copy; {new Date().getFullYear()} LUXONN. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray text-xs tracking-widest uppercase hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray text-xs tracking-widest uppercase hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
