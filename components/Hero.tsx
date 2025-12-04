"use client";

import Link from "next/link";

const Hero: React.FC = () => {

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32">
      {/* Subtle accents */}
      <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-primary/20 rounded-full blur-[100px] opacity-40 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-purple-500/20 rounded-full blur-[100px] opacity-40 mix-blend-screen" style={{ animationDelay: "4s" }} />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="space-y-8 animate-slide-up">
          <div className="space-y-4">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary mb-4 animate-fade-in backdrop-blur-sm">
              New: Morrow Pillow Gen 2 Now Available
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-thin tracking-tighter leading-tight">
              <span className="block text-white pb-4">Unlock Your</span>
              <span className="block gradient-text-green pb-4">Nightly Genius</span>
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed">
            The world's first AI-powered pillow that decodes your subconscious. 
            Clinically proven to improve dream recall by 140% 
            and emotional clarity by 85%.
          </p>

          <div className="flex flex-col items-center gap-4 pt-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/product"
                className="px-8 py-4 bg-primary text-black font-medium rounded-full hover:bg-primary/90 transition-all duration-300 shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_30px_rgba(74,222,128,0.5)] transform hover:-translate-y-0.5"
                aria-label="Shop the product"
              >
                Shop Morrow Pillow - $299
              </Link>
              <Link
                href="/technology"
                className="px-8 py-4 border border-white/20 text-white font-medium rounded-full hover:border-white/40 hover:bg-white/5 transition-all duration-300"
                aria-label="Learn more about Morrow"
              >
                How it Works
              </Link>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              30-night risk-free trial • Free shipping • 2-year warranty
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
