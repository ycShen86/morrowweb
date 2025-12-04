"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Image from "next/image";

export default function ProductPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      <Navigation scrolled={scrolled} />

      {/* Hero / Product Title */}
      <section className="pt-32 pb-16 px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-light tracking-tighter mb-4 text-white">The Morrow One</h1>
        <p className="text-xl text-gray-400 font-light">Soft-touch hardware. Hard-hitting data.</p>
      </section>

      {/* Product Visual & Specs */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          {/* Image Placeholder */}
          <div className="bg-white/5 aspect-[4/5] rounded-3xl border border-white/10 flex items-center justify-center relative overflow-hidden">
             <Image 
               src="/morrow-product-pic.png" 
               alt="Morrow Pillow" 
               fill 
               className="object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
             />
          </div>

          {/* Details */}
          <div className="space-y-16 pt-8">
            
            {/* Material Breakdown */}
            <div className="space-y-8">
              <h2 className="text-2xl font-medium text-white">Material Breakdown</h2>
              <ul className="space-y-6">
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-gray-500">Cover</span>
                  <span className="font-medium text-gray-300">Tencel™ cooling fabric (White)</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-gray-500">Core</span>
                  <span className="font-medium text-gray-300">Aerospace-grade memory foam</span>
                </li>
                 <li className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-gray-500">Tech</span>
                  <span className="font-medium text-gray-300">Embedded <i className="text-primary not-italic">Cortex</i> sensor layer</span>
                </li>
              </ul>
            </div>

            {/* The Pairing */}
            <div className="bg-white/5 p-8 rounded-2xl space-y-4 border border-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-medium text-white">Works exclusively with the Morrow App</h3>
              <p className="text-gray-400 font-light text-sm">
                Seamless pairing via Bluetooth 5.0. Your data syncs automatically every morning.
              </p>
            </div>

            {/* Pricing & CTA */}
            <div className="space-y-6">
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-light text-white">$399</span>
                <span className="text-gray-500 font-light">USD</span>
              </div>

              {/* Student Discount */}
              <div className="bg-white/5 px-4 py-3 rounded-xl border border-white/10 flex items-start gap-3">
                <div className="mt-1 text-primary">
                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M12 12v9"/></svg>
                </div>
                <div className="text-sm">
                  <span className="font-medium text-white block">Student Discount Available</span>
                  <span className="text-gray-400">Save 15% with a <a href="#" className="underline decoration-gray-600 hover:decoration-white transition-all text-gray-300">valid student ID</a>.</span>
                </div>
              </div>

              <p className="text-sm text-gray-500">Includes: The Pillow + Hub + 1 Year Morrow+ Membership.</p>
              <button className="w-full py-4 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                Add to Cart
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* The Stickiness Feature */}
      <section className="py-32 px-6 bg-white/5 border-y border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-4">
             <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white">Start your streak.</h2>
             <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
               The Morrow App gamifies your self-discovery. Build your "Lucidity Streak" by reviewing your dream logs every morning.
             </p>
          </div>
          
          {/* Streak Visual */}
           <div className="relative max-w-sm mx-auto aspect-square bg-black/40 rounded-[3rem] border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden backdrop-blur-md">
              <div className="text-center space-y-2">
                 <div className="text-6xl font-bold text-white">7</div>
                 <div className="text-sm uppercase tracking-widest text-gray-500">Day Streak</div>
                 <div className="w-32 h-32 rounded-full border-4 border-primary border-t-transparent mx-auto mt-4 transform rotate-45 shadow-[0_0_15px_rgba(74,222,128,0.3)]"></div>
              </div>
           </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </main>
  );
}
