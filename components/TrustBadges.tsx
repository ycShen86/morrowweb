import React from 'react';

const TrustBadges = () => {
  return (
    <section className="py-24 bg-white/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <div className="mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-black">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-3 text-gray-900">Try risk-free for 30 nights</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Enjoy the Morrow Pillow at home, and return it for a full refund if you don't love it
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <div className="mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-black">
                <path d="M10 17h4V5H2v12h3" />
                <path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5" />
                <path d="M14 17h1" />
                <circle cx="7.5" cy="17.5" r="2.5" />
                <circle cx="17.5" cy="17.5" r="2.5" />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-3 text-gray-900">Free shipping & returns</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Free shipping in 30+ countries with no-cost, hassle-free returns
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <div className="mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-black">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-3 text-gray-900">Financing at 0% APR</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Enjoy better sleep now and pay interest-free over 36 months, with Affirm†
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
