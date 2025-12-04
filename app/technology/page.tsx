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
    <main className="min-h-screen bg-background text-foreground">
      <Navigation scrolled={scrolled} />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="space-y-6">
            <div className="text-sm text-gray-500 uppercase tracking-widest">02 Technology</div>
            <h1 className="text-6xl md:text-8xl font-light tracking-tighter text-white">
              Clinically <span className="gradient-text-green">Validated</span>
              <br />Technology
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Born from the labs of MIT and Harvard. Combining medical-grade neuroscience, artificial intelligence, 
              and psychoanalytic theory to decode the language of your subconscious mind.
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
                <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-white">Neural Sensing Technology</h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Our 64-channel EEG sensor array is embedded seamlessly within the pillow fabric, 
                  capturing brain wave patterns with medical-grade precision. The sensors detect 
                  delta, theta, alpha, beta, and gamma waves, identifying REM cycles and dream states 
                  with 95% accuracy.
                </p>
                <div className="space-y-3 pt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                    <span className="text-gray-300">64-channel EEG array</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                    <span className="text-gray-300">Medical-grade sensors</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                    <span className="text-gray-300">Real-time processing</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                  <div className="text-8xl grayscale opacity-80">🧠</div>
                </div>
              </div>
            </div>

            {/* Technology 2 */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="aspect-square bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                  <div className="text-8xl grayscale opacity-80">✨</div>
                </div>
              </div>
              <div className="space-y-6 order-1 lg:order-2">
                <div className="text-sm text-gray-500 font-mono">0.2</div>
                <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-white">Dream Reconstruction AI</h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Our proprietary Neural-GPT v4.5 model translates brain activity into coherent dream 
                  narratives. Trained on millions of sleep sessions and validated dream reports, the AI 
                  reconstructs visual imagery, emotions, and narrative structures from raw neural data.
                </p>
                <div className="space-y-3 pt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                    <span className="text-gray-300">Neural-GPT v4.5 architecture</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                    <span className="text-gray-300">Multi-modal processing</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                    <span className="text-gray-300">Continuous learning</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Technology 3 */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <div className="text-sm text-gray-500 font-mono">0.3</div>
                <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-white">Psychoanalytic Framework</h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Our analysis engine integrates Jungian archetypes, Freudian symbolism, and modern 
                  cognitive neuroscience. The AI identifies recurring patterns, emotional themes, and 
                  symbolic content, generating comprehensive identity reports that map your psychological 
                  landscape.
                </p>
                <div className="space-y-3 pt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                    <span className="text-gray-300">Jungian & Freudian models</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                    <span className="text-gray-300">Pattern recognition</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                    <span className="text-gray-300">Longitudinal analysis</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                  <div className="text-8xl grayscale opacity-80">🔬</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Partners */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6 mb-20">
            <div className="text-sm text-gray-500 uppercase tracking-widest">Research</div>
            <h2 className="text-5xl md:text-6xl font-light tracking-tighter text-white">
              <span className="gradient-text">Validated</span> by Science
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Founded by Harvard students and developed by researchers at MIT and Harvard, Morrow is a spin-out 
              from leading neuroscience research labs, bringing clinical sleep science to your bedroom.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Origins",
                description: "Developed by researchers at MIT and Harvard, spinning out from top neuroscience labs.",
                stat: "MIT/Harvard",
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
                className="p-8 bg-white/5 rounded-2xl border border-white/10 text-center shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors"
              >
                <div className="text-5xl font-light tracking-tighter gradient-text mb-4">{item.stat}</div>
                <h3 className="text-2xl font-light tracking-tighter mb-3 text-white">{item.title}</h3>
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
