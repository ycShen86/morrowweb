"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function ProductPage() {
  const [scrolled, setScrolled] = useState(false);
  const featuresSection = useScrollAnimation({ threshold: 0.2 });
  const specsSection = useScrollAnimation({ threshold: 0.2 });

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
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Product Visual */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/10 float-gentle">
                <div className="text-center space-y-4">
                  <div className="text-9xl">🌙</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-blue-500/30 rounded-3xl blur-3xl -z-10" />
            </div>

            {/* Product Info */}
            <div className="space-y-8 order-1 lg:order-2">
              <div className="space-y-4">
                <div className="text-sm text-gray-500 uppercase tracking-widest">01 Product</div>
                <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
                  M¹ Pillow
                </h1>
                <p className="text-2xl text-gray-400">
                  Your gateway to inner understanding
                </p>
              </div>

              <div className="h-px bg-white/10" />

              <div className="space-y-6">
                <p className="text-lg text-gray-400 leading-relaxed">
                  The M¹ Pillow is the world's first AI-enabled sleep device designed to capture and 
                  analyze your dreams. Through advanced neural sensing technology and psychoanalytic AI, 
                  we transform your nightly rest into a journey of self-discovery.
                </p>

                <div className="grid grid-cols-2 gap-6 py-8">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold">∞</div>
                    <div className="text-sm text-gray-400">Dream Sessions</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold">95%</div>
                    <div className="text-sm text-gray-400">Accuracy Rate</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold">AI</div>
                    <div className="text-sm text-gray-400">Powered Analysis</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold">24/7</div>
                    <div className="text-sm text-gray-400">Monitoring</div>
                  </div>
                </div>

                <button
                  className="px-8 py-4 bg-white text-black font-medium rounded-full magnetic-button"
                  tabIndex={0}
                  aria-label="Pre-order M¹ Pillow"
                >
                  Pre-Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresSection.elementRef} className="relative py-32 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center space-y-6 mb-20 scroll-fade-in ${featuresSection.isVisible ? 'is-visible' : ''}`}>
            <div className="text-sm text-gray-500 uppercase tracking-widest">Features</div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              <span className="gradient-text">Advanced Technology</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Neural Sensing",
                description: "Advanced sensors detect brain wave patterns and physiological signals during sleep cycles.",
                icon: "🧠",
              },
              {
                title: "Dream Capture",
                description: "Proprietary AI algorithms reconstruct dream narratives from neural activity in real-time.",
                icon: "✨",
              },
              {
                title: "AI Analysis",
                description: "Deep learning models trained on psychological frameworks analyze dream content.",
                icon: "🔬",
              },
              {
                title: "Identity Reports",
                description: "Comprehensive reports revealing patterns and insights about your subconscious.",
                icon: "📊",
              },
              {
                title: "Privacy First",
                description: "All data is encrypted and stored locally. You own your dreams and insights.",
                icon: "🔒",
              },
              {
                title: "Cloud Sync",
                description: "Optional cloud backup keeps your dream journal accessible across devices.",
                icon: "☁️",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className={`p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 card-hover scroll-fade-in ${featuresSection.isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section ref={specsSection.elementRef} className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center space-y-6 mb-20 scroll-fade-in ${specsSection.isVisible ? 'is-visible' : ''}`}>
            <div className="text-sm text-gray-500 uppercase tracking-widest">Specifications</div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              Technical <span className="gradient-text">Details</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-6">Hardware</h3>
              <div className="space-y-4">
                {[
                  { label: "Dimensions", value: "50 × 70 cm" },
                  { label: "Weight", value: "1.2 kg" },
                  { label: "Material", value: "Memory foam with neural fabric" },
                  { label: "Sensors", value: "64-channel EEG array" },
                  { label: "Battery Life", value: "30 days per charge" },
                  { label: "Connectivity", value: "Bluetooth 5.0, Wi-Fi 6" },
                ].map((spec, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-gray-400">{spec.label}</span>
                    <span className="font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-6">Software</h3>
              <div className="space-y-4">
                {[
                  { label: "AI Model", value: "Neural-GPT v4.5" },
                  { label: "Analysis Time", value: "Real-time" },
                  { label: "Languages", value: "12 supported" },
                  { label: "App Platform", value: "iOS, Android, Web" },
                  { label: "Updates", value: "Over-the-air (OTA)" },
                  { label: "Warranty", value: "2 years" },
                ].map((spec, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-white/10">
                    <span className="text-gray-400">{spec.label}</span>
                    <span className="font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </main>
  );
}

