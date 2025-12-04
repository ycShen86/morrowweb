"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const appShowcase = useScrollAnimation({ threshold: 0.2 });
  const triadSection = useScrollAnimation({ threshold: 0.2 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 overflow-x-hidden">
      <Navigation scrolled={scrolled} />

      {/* Hero Section */}
      <section className="relative w-screen h-[100dvh] flex items-center justify-center overflow-hidden left-[50%] ml-[-50vw]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/hero.png" 
            alt="Morrow Hero Background" 
            fill
            className="object-cover"
            priority
            quality={100}
          />
          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 px-6 w-full max-w-7xl mx-auto">
          <div className="mx-auto space-y-8 animate-fade-in-up backdrop-blur-md bg-black/30 border border-white/10 p-8 md:p-12 rounded-3xl max-w-3xl shadow-2xl text-center">
             <h1 className="text-6xl md:text-7xl font-light tracking-tighter leading-[0.95] text-white drop-shadow-lg">
             Decode Your Dreams. Design Your Reality.
            </h1>
            <p className="text-xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Developed by researchers at MIT and Harvard. Morrow is the first smart pillow that translates invisible REM signals into coherent narratives. Wake up to actionable psychological insights delivered directly to the app. Start understanding the other 33% of your life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <Link
                href="/product"
                className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-all duration-300 text-center shadow-lg hover:shadow-xl"
              >
                Shop The Pillow
              </Link>
              <Link
                href="/the-app"
                className="px-8 py-4 bg-black/50 backdrop-blur-sm text-white border border-white/20 font-medium rounded-full hover:bg-black/70 hover:border-white/40 transition-all duration-300 text-center flex items-center justify-center group shadow-sm"
              >
                Explore the App 
                <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The App Showcase */}
      <section ref={appShowcase.elementRef} className="py-32 px-6 bg-background border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Copy */}
            <div className={`space-y-8 scroll-fade-in ${appShowcase.isVisible ? 'is-visible' : ''}`}>
              <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white">
                Your Subconscious. <br/>
                <span className="text-gray-500">Pocket-Sized.</span>
              </h2>
              <p className="text-xl text-gray-400 font-light leading-relaxed">
                The Morrow App is your all-in-one command center. Control your pillow’s sensitivity, view your sleep stats, and read your dream analysis—all in one place.
              </p>
              
              <ul className="space-y-6 pt-4">
                {[
                  { title: "Dream Feed", desc: "Scroll through your dreams like a news feed." },
                  { title: "The Dashboard", desc: "Hardware controls & battery status." },
                  { title: "Mind Metrics", desc: "Daily psychological readiness scores." }
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 mt-1 border border-white/20 rounded-full flex-shrink-0 bg-white/5" /> 
                    <div>
                      <span className="block font-medium text-white">{feature.title}</span>
                      <span className="text-gray-500 font-light">{feature.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-6 space-y-6">
                <Link href="/the-app" className="text-white border-b border-white pb-0.5 hover:opacity-50 transition-opacity">
                  See the Interface
                </Link>
                <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                   <div className="h-10 w-32 bg-white/10 border border-white/10 rounded text-xs flex items-center justify-center text-gray-400">App Store</div>
                   <div className="h-10 w-32 bg-white/10 border border-white/10 rounded text-xs flex items-center justify-center text-gray-400">Google Play</div>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className={`relative h-[700px] bg-zinc-900 rounded-[3rem] border-8 border-zinc-800 shadow-2xl overflow-hidden scroll-fade-in ${appShowcase.isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
               <Image
                 src="/morrow-app-mockup.png"
                 alt="Morrow App Interface Mockup"
                 fill
                 className="object-cover opacity-90"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* The Triad Feature Breakdown */}
      <section ref={triadSection.elementRef} className="py-32 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "The Sensor Grid",
                subtitle: "Invisible Tech.",
                detail: "10,000 textile sensors woven into the fabric. You won't feel them, but they feel everything.",
                image: "/sensor-grid.png"
              },
              {
                title: "The Synthesis",
                subtitle: "DreamStream™ AI.",
                detail: "Your REM activity is processed instantly and sent to the Morrow App as a coherent narrative before you even open your eyes.",
                image: "/synthesis.png"
              },
              {
                title: "The Insight",
                subtitle: "Actionable Psychology.",
                detail: "Receive life advice based on your deep-mind data. Anxiety trends, creativity spikes, and emotional warnings—delivered daily.",
                image: "/insight.png"
              }
            ].map((item, index) => (
              <div 
                key={index} 
                className={`space-y-6 scroll-fade-in ${triadSection.isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <div className="relative aspect-square bg-black/20 border border-white/10 rounded-2xl overflow-hidden mb-6 backdrop-blur-sm">
                   <Image
                     src={item.image}
                     alt={item.title}
                     fill
                     className="object-cover hover:scale-105 transition-transform duration-500"
                   />
                </div>
                <h3 className="text-2xl font-light text-white">{item.title}</h3>
                <div className="space-y-2">
                  <strong className="block text-sm font-bold uppercase tracking-wider text-primary">{item.subtitle}</strong>
                  <p className="text-gray-400 leading-relaxed font-light">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Ticker */}
      <section className="py-16 bg-black border-y border-white/10 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[1, 2, 3, 4].map((i) => (
             <div key={i} className="flex items-center gap-16 mx-8">
                <span className="text-3xl md:text-4xl font-light text-gray-300">"The interface is so clean it feels like clarity itself." — The Verge</span>
                <span className="h-2 w-2 rounded-full bg-gray-700"></span>
                <span className="text-3xl md:text-4xl font-light text-gray-300">"Finally, a sleep tracker that tells you WHY you slept that way." — TechCrunch</span>
                <span className="h-2 w-2 rounded-full bg-gray-700"></span>
             </div>
          ))}
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </main>
  );
}
