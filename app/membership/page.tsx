"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function MembershipPage() {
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

      {/* Header */}
      <section className="pt-32 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white">
            Go deeper with <span className="gradient-text">Morrow+</span>.
          </h1>
          <p className="text-xl text-gray-400 font-light">
            Your pillow captures the signal. The App decodes the meaning.
          </p>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="overflow-hidden border border-white/10 rounded-3xl backdrop-blur-sm bg-white/5">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5">
                  <th className="p-6 md:p-8 text-sm font-medium text-gray-400 uppercase tracking-wider border-b border-white/10 w-1/3">Feature</th>
                  <th className="p-6 md:p-8 text-xl font-light text-white border-b border-white/10 w-1/3">Free Tier</th>
                  <th className="p-6 md:p-8 text-xl font-medium text-white border-b border-white/10 w-1/3 bg-primary">Morrow+ ($19/mo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="p-6 md:p-8 font-medium text-gray-200">App Access</td>
                  <td className="p-6 md:p-8 text-gray-400">Basic Stats</td>
                  <td className="p-6 md:p-8 font-bold text-white bg-primary/90">Full Access</td>
                </tr>
                <tr>
                  <td className="p-6 md:p-8 font-medium text-gray-200">Dream Records</td>
                  <td className="p-6 md:p-8 text-gray-400">Text Summary</td>
                  <td className="p-6 md:p-8 font-bold text-white bg-primary/90">Audio & Visual Replay</td>
                </tr>
                <tr>
                  <td className="p-6 md:p-8 font-medium text-gray-200">Analysis</td>
                  <td className="p-6 md:p-8 text-gray-400">Weekly Report</td>
                  <td className="p-6 md:p-8 font-bold text-white bg-primary/90">Daily Deep-Dive</td>
                </tr>
                 <tr>
                  <td className="p-6 md:p-8 font-medium text-gray-200">History</td>
                  <td className="p-6 md:p-8 text-gray-400">7 Days</td>
                  <td className="p-6 md:p-8 font-bold text-white bg-primary/90">Unlimited Cloud Storage</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Retention Copy */}
          <div className="mt-16 text-center space-y-8">
            <p className="text-xl md:text-2xl font-light italic text-gray-300 max-w-3xl mx-auto">
              "Unlock the full potential of the Morrow App. Users with Morrow+ report 3x higher satisfaction with their waking life."
            </p>
            
            <div className="space-y-3">
              <Link
                href="/product"
                className="inline-block px-10 py-4 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              >
                Get Morrow+
              </Link>
              <p className="text-sm text-gray-500">
                <span className="font-medium text-gray-300">Student?</span> Get 50% off membership with <a href="#" className="underline decoration-gray-600 hover:decoration-white transition-all text-gray-300">valid student ID</a>.
              </p>
            </div>

             <p className="text-sm text-gray-500">Included for 1 year with purchase of Morrow Pillow.</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
