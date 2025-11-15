"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const overviewSection = useScrollAnimation({ threshold: 0.2 });
  const productSection = useScrollAnimation({ threshold: 0.2 });
  const featuresSection = useScrollAnimation({ threshold: 0.2 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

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
      <Hero />
      
      {/* Overview Section */}
      <section ref={overviewSection.elementRef} className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center space-y-6 mb-20 scroll-fade-in ${overviewSection.isVisible ? 'is-visible' : ''}`}>
            <div className="text-sm text-gray-500 uppercase tracking-widest">Overview</div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              <span className="gradient-text">Breakthrough</span> Technology
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Morrow is pioneering AI-driven dream analysis designed to enhance self-understanding 
              and unlock the mysteries of your subconscious mind.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: "0.1",
                title: "Our Mission",
                description: "Making self-discovery accessible through sleep technology and AI-powered psychoanalytic insights.",
              },
              {
                number: "0.2",
                title: "Our Vision",
                description: "Lead the future of consciousness exploration with invisible, intuitive dream recording technology.",
              },
              {
                number: "0.3",
                title: "Our Ambition",
                description: "Transform how humanity understands the subconscious through rigorous science and elegant design.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 card-hover scroll-fade-in ${overviewSection.isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <div className="space-y-4">
                  <div className="text-sm text-gray-500 font-mono">{item.number}</div>
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Preview */}
      <section ref={productSection.elementRef} className="relative py-32 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={`relative scroll-fade-in ${productSection.isVisible ? 'is-visible' : ''}`}>
              <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/10 float-gentle">
                <div className="text-center space-y-4">
                  <div className="text-9xl">🌙</div>
                  <div className="text-2xl font-light text-gray-400">M¹ Pillow</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-blue-500/30 rounded-3xl blur-3xl -z-10" />
            </div>

            <div className={`space-y-8 scroll-fade-in ${productSection.isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
              <div className="space-y-4">
                <div className="text-sm text-gray-500 uppercase tracking-widest">Meet M¹ Pillow</div>
                <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                  Your Gateway to
                  <span className="block gradient-text">Inner Understanding</span>
                </h2>
              </div>

              <p className="text-lg text-gray-400 leading-relaxed">
                Advanced AI sensors and neural monitoring technology capture your dreams in unprecedented 
                detail, transforming them into meaningful insights about your identity and emotions.
              </p>

              <Link
                href="/product"
                className="inline-block px-8 py-4 bg-white text-black font-medium rounded-full magnetic-button"
              >
                Explore in Depth
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section ref={featuresSection.elementRef} className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center space-y-6 mb-20 scroll-fade-in ${featuresSection.isVisible ? 'is-visible' : ''}`}>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              Where the Future is
              <br />
              <span className="gradient-text">Wearable</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {[
              {
                number: "1.0",
                title: "Scientific Evidence",
                description: "Dream analysis backed by rigorous neuroscience research and clinical validation.",
                link: "/technology",
                linkText: "Learn How",
              },
              {
                number: "2.0",
                title: "Join Our Programs",
                description: "Be part of the future. Explore beta testing and partnership opportunities.",
                link: "/programs",
                linkText: "Get Involved",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`group p-12 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 card-hover scroll-fade-in ${featuresSection.isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <div className="space-y-6">
                  <div className="text-6xl font-bold text-white/10 transition-all duration-300 group-hover:text-white/20">
                    {item.number}
                  </div>
                  <h3 className="text-3xl font-bold group-hover:gradient-text transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-lg text-gray-400 leading-relaxed">{item.description}</p>
                  <Link
                    href={item.link}
                    className="inline-flex items-center text-white hover:text-gray-300 transition-all duration-300 link-underline"
                  >
                    {item.linkText}
                    <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaSection.elementRef} className="relative py-32 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className={`max-w-4xl mx-auto text-center space-y-8 scroll-fade-in ${ctaSection.isVisible ? 'is-visible' : ''}`}>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
            <span className="gradient-text">Get in Touch</span>
          </h2>
          <p className="text-xl text-gray-400">
            Questions, ideas, or just curious? We're here. Reach out and let's explore the future together.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-black font-medium rounded-full magnetic-button"
          >
            Say Hello
          </Link>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </main>
  );
}

