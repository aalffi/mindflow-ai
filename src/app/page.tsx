import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#030014] text-white overflow-x-hidden">
      
      {/* Global Neon Blur Background Lights */}
      <div className="absolute top-[20%] left-0 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[60%] right-0 w-[550px] h-[550px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none"></div>
      
      {/* Sticky Top Header Navigation */}
      <Navbar />
      
      {/* Landing Main Sections */}
      <main>
        <Hero />
        <Features />
        <Pricing />
      </main>
      
      {/* Tech Footer */}
      <Footer />
    </div>
  );
}
