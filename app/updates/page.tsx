"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function UpdatesPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const updates = [
    {
      date: "November 15, 2025",
      category: "Product",
      title: "Beta Program Applications Open",
      description: "We're thrilled to announce that applications for our exclusive beta testing program are now open. Selected participants will receive early access to M¹ Pillow and help shape the future of dream analysis technology.",
      image: "🚀",
    },
    {
      date: "November 1, 2025",
      category: "Research",
      title: "Clinical Trials Successfully Completed",
      description: "Our phase 3 clinical trials have concluded with remarkable results. Over 500 participants across 12 sleep laboratories achieved 95% accuracy in dream detection and analysis, validating our technology's effectiveness.",
      image: "✅",
    },
    {
      date: "October 20, 2025",
      category: "Technology",
      title: "Neural-GPT v4.5 Breakthrough",
      description: "Our psychoanalytic AI has achieved a major milestone in symbolic interpretation, doubling insight accuracy in identity reports. The new model processes dream narratives with unprecedented nuance and depth.",
      image: "🧠",
    },
    {
      date: "October 5, 2025",
      category: "Partnership",
      title: "New Research Collaborations",
      description: "Morrow has partnered with leading universities and sleep research institutions to advance the science of dream analysis. These collaborations will accelerate innovation in consciousness studies.",
      image: "🤝",
    },
    {
      date: "September 15, 2025",
      category: "Company",
      title: "Series A Funding Announced",
      description: "We're excited to share that Morrow has raised $25M in Series A funding to scale production and expand our research team. This investment will help us bring dream recording technology to more people worldwide.",
      image: "💰",
    },
    {
      date: "September 1, 2025",
      category: "Technology",
      title: "64-Channel Sensor Array Unveiled",
      description: "Our engineering team has successfully integrated a 64-channel EEG sensor array into the pillow fabric, achieving medical-grade neural sensing in a comfortable, non-invasive format.",
      image: "🔬",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation scrolled={scrolled} />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="space-y-6">
            <div className="text-sm text-gray-500 uppercase tracking-widest">04 Updates</div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
              Our
              <br />
              <span className="gradient-text">Journey</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Follow our progress as we bring dream recording technology from concept to reality. 
              Every milestone brings us closer to unlocking the mysteries of the subconscious.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {updates.map((update, index) => (
              <div
                key={index}
                className="group relative"
              >
                {/* Timeline line */}
                {index < updates.length - 1 && (
                  <div className="absolute left-8 top-24 bottom-0 w-px bg-gradient-to-b from-white/20 to-transparent hidden md:block" />
                )}
                
                <div className="relative p-8 md:p-12 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-500 hover:bg-white/10">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-3xl border border-white/10">
                        {update.image}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="px-3 py-1 text-xs font-medium bg-white/10 rounded-full">
                          {update.category}
                        </span>
                        <span className="text-sm text-gray-500">{update.date}</span>
                      </div>
                      <h3 className="text-3xl font-bold group-hover:gradient-text transition-all duration-300">
                        {update.title}
                      </h3>
                      <p className="text-lg text-gray-400 leading-relaxed">
                        {update.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Stay <span className="gradient-text">Updated</span>
              </h2>
              <p className="text-lg text-gray-400">
                Subscribe to our newsletter for the latest news, research findings, and product updates.
              </p>
            </div>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-white/30 transition-colors text-white placeholder:text-gray-500"
                required
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-105"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </main>
  );
}

