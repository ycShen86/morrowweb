"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function TheAppPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground font-sans p-0 m-0 overflow-x-hidden">
      <Navigation scrolled={scrolled} />

      {/* Hero Section */}
      <section className="relative w-screen h-[100dvh] flex items-center justify-center overflow-hidden left-[50%] ml-[-50vw]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/app-hero.png"
            alt="Morrow App Interface"
            fill
            className="object-cover object-center"
            priority
            quality={100}
          />
          {/* Overlay gradient for text readability */}
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center px-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-8 text-white drop-shadow-lg">
            Control Center for your Mind.
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto font-light drop-shadow-md">
             The Morrow App is your all-in-one command center. Syncing seamlessly with the pillow to decode your subconscious.
          </p>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto space-y-32">
          
          {/* Feature 1 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-light text-white">The Dream Journal (Automated)</h2>
              <p className="text-lg text-gray-400 leading-relaxed font-light">
                Stop trying to scribble down dreams when you wake up. Morrow transcribes them for you. Edit, tag, and share your narratives directly from the app.
              </p>
            </div>
            <div className="bg-white/5 aspect-square rounded-2xl border border-white/10 backdrop-blur-sm overflow-hidden relative">
              <Image
                src="/morrowapp1.png"
                alt="Dream Journal UI"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Feature 2 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="md:order-2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-light text-white">The Therapist Integration</h2>
              <p className="text-lg text-gray-400 leading-relaxed font-light">
                Export your monthly "Psych Report" as a PDF. Send your subconscious data directly to your therapist or life coach with one tap.
              </p>
            </div>
             <div className="md:order-1 bg-white/5 aspect-square rounded-2xl border border-white/10 backdrop-blur-sm overflow-hidden relative">
              <Image
                src="/morrowapp2.png"
                alt="Therapist Integration UI"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Feature 3 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-light text-white">Hardware Control</h2>
              <p className="text-lg text-gray-400 leading-relaxed font-light">
                Adjust sensor sensitivity, set smart alarms that wake you <i>after</i> a dream cycle ends, and manage firmware updates.
              </p>
            </div>
            <div className="bg-white/5 aspect-square rounded-2xl border border-white/10 backdrop-blur-sm overflow-hidden relative">
              <Image
                src="/morowapp3.png"
                alt="Hardware Control UI"
                fill
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Download CTA Bar (Sticky) */}
      <div className="sticky bottom-0 left-0 right-0 bg-black/80 backdrop-blur-md border-t border-white/10 py-6 px-6 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-lg font-medium text-white">Experience the demo mode.</p>
          <div className="flex items-center gap-4">
            <button className="bg-white text-black px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
              Apple App Store
            </button>
            <button className="bg-transparent border border-white/30 text-white px-6 py-3 rounded-lg text-sm font-medium hover:border-white hover:bg-white/5 transition-colors">
              Google Play Store
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
