"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function ProgramsPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const programs = [
    {
      title: "Beta Testing Program",
      tag: "Now Open",
      description: "Be among the first to experience Morrow Pillow. Join our exclusive beta testing program and help shape the future of dream analysis.",
      features: [
        "Early access to Morrow Pillow",
        "Direct feedback channel to our team",
        "Discounted pricing for participants",
        "Priority support and updates",
      ],
      cta: "Apply Now",
    },
    {
      title: "Research Partnership",
      tag: "For Institutions",
      description: "Partner with Morrow to advance sleep science and psychoanalytic research. Access our technology and data for academic studies.",
      features: [
        "Academic licensing program",
        "Collaborative research opportunities",
        "Access to anonymized datasets",
        "Co-publication opportunities",
      ],
      cta: "Learn More",
    },
    {
      title: "Developer Program",
      tag: "Coming Soon",
      description: "Build applications and integrations on top of Morrow's dream analysis platform. Access our APIs and SDK for custom solutions.",
      features: [
        "RESTful API access",
        "Comprehensive SDK",
        "Developer documentation",
        "Community support",
      ],
      cta: "Join Waitlist",
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation scrolled={scrolled} />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="space-y-6">
            <div className="text-sm text-gray-500 uppercase tracking-widest">03 Programs</div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white">
              Join the
              <br />
              <span className="gradient-text">Movement</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Be part of the future of self-discovery. Explore our programs designed for 
              early adopters, researchers, and developers.
            </p>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-12">
            {programs.map((program, index) => (
              <div
                key={index}
                className="group relative p-12 bg-white/5 rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 shadow-lg backdrop-blur-sm"
              >
                <div className="grid lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center gap-4">
                      <span className="px-4 py-1.5 text-xs font-medium bg-primary/20 text-primary border border-primary/20 rounded-full">
                        {program.tag}
                      </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white group-hover:gradient-text transition-all duration-300">
                      {program.title}
                    </h2>
                    <p className="text-lg text-gray-400 leading-relaxed">
                      {program.description}
                    </p>
                    <div className="space-y-3 pt-4">
                      {program.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_5px_rgba(74,222,128,0.8)]" />
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-center lg:justify-end">
                    <button
                      className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-105"
                      tabIndex={0}
                      aria-label={program.cta}
                    >
                      {program.cta}
                    </button>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-3xl -z-10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="relative py-32 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6 mb-20">
            <div className="text-sm text-gray-500 uppercase tracking-widest">Community</div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white">
              Built <span className="gradient-text">Together</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Join our growing community of dreamers, researchers, and innovators exploring 
              the frontiers of consciousness.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                stat: "1,000+",
                label: "Beta Applications",
                description: "From 45 countries worldwide",
              },
              {
                stat: "25+",
                label: "Research Partners",
                description: "Universities and institutions",
              },
              {
                stat: "100+",
                label: "Developers",
                description: "On the waitlist",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 bg-white/5 rounded-2xl border border-white/10 text-center shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors"
              >
                <div className="text-5xl font-bold gradient-text mb-4">{item.stat}</div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.label}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </main>
  );
}
