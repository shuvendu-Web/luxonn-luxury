import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactSection from "../components/Contact";

export const metadata = {
  title: "Contact Us | Luxonn Real Estate",
  description: "Get in touch with Luxonn's elite real estate agents.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#111111] flex flex-col">
      <Navbar />

      {/* 
        We add a spacer div here so the Navbar doesn't overlap the Contact section, 
        since the Contact section was originally built for a scrolling single-page. 
      */}
      <div className="pt-24"></div>

      <div className="flex-grow">
        <ContactSection />
      </div>

      <Footer />
    </main>
  );
}
