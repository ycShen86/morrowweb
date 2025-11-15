"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function TechnologyPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation scrolled={scrolled} />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="space-y-6">
            <div className="text-sm text-gray-500 uppercase tracking-widest">02 Technology</div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
              The <span className="gradient-text">Science</span>
              <br />Behind Dreams
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Combining neuroscience, artificial intelligence, and psychoanalytic theory to decode 
              the language of your subconscious mind.
            </p>
          </div>
        </div>
      </section>

      {/* Core Technologies */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-24">
            {/* Technology 1 */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <div className="text-sm text-gray-500 font-mono">0.1</div>
                <h2 className="text-4xl md:text-5xl font-bold">Neural Sensing Technology</h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Our 64-channel EEG sensor array is embedded seamlessly within the pillow fabric, 
                  capturing brain wave patterns with medical-grade precision. The sensors detect 
                  delta, theta, alpha, beta, and gamma waves, identifying REM cycles and dream states 
                  with 95% accuracy.
                </p>
                <div className="space-y-3 pt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full" />
                    <span className="text-gray-300">64-channel EEG array</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-gray-300">Medical-grade sensors</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                    <span className="text-gray-300">Real-time processing</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <div className="text-8xl">🧠</div>
                </div>
              </div>
            </div>

            {/* Technology 2 */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="aspect-square bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <div className="text-8xl">✨</div>
                </div>
              </div>
              <div className="space-y-6 order-1 lg:order-2">
                <div className="text-sm text-gray-500 font-mono">0.2</div>
                <h2 className="text-4xl md:text-5xl font-bold">Dream Reconstruction AI</h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Our proprietary Neural-GPT v4.5 model translates brain activity into coherent dream 
                  narratives. Trained on millions of sleep sessions and validated dream reports, the AI 
                  reconstructs visual imagery, emotions, and narrative structures from raw neural data.
                </p>
                <div className="space-y-3 pt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-gray-300">Neural-GPT v4.5 architecture</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                    <span className="text-gray-300">Multi-modal processing</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full" />
                    <span className="text-gray-300">Continuous learning</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Technology 3 */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <div className="text-sm text-gray-500 font-mono">0.3</div>
                <h2 className="text-4xl md:text-5xl font-bold">Psychoanalytic Framework</h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Our analysis engine integrates Jungian archetypes, Freudian symbolism, and modern 
                  cognitive neuroscience. The AI identifies recurring patterns, emotional themes, and 
                  symbolic content, generating comprehensive identity reports that map your psychological 
                  landscape.
                </p>
                <div className="space-y-3 pt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                    <span className="text-gray-300">Jungian & Freudian models</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full" />
                    <span className="text-gray-300">Pattern recognition</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-gray-300">Longitudinal analysis</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <div className="text-8xl">🔬</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Partners */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6 mb-20">
            <div className="text-sm text-gray-500 uppercase tracking-widest">Research</div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              <span className="gradient-text">Validated</span> by Science
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Sleep Labs",
                description: "Validated in 12 certified sleep laboratories across North America and Europe.",
                stat: "12+",
              },
              {
                title: "Participants",
                description: "Clinical trials with over 500 participants showing 95% satisfaction rates.",
                stat: "500+",
              },
              {
                title: "Publications",
                description: "Research findings published in peer-reviewed neuroscience journals.",
                stat: "8",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 text-center"
              >
                <div className="text-5xl font-bold gradient-text mb-4">{item.stat}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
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

