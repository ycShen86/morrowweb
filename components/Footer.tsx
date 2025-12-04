"use client";

import Link from "next/link";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10 px-6 text-white font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          {/* Newsletter - Takes up 2 columns on large screens */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-lg font-medium">Stay Awake to Your Dreams.</h3>
            <p className="text-gray-400 font-light">Input your email for sleep science updates.</p>
            <div className="flex gap-2 max-w-md">
               <input 
                 type="email" 
                 placeholder="email@address.com" 
                 className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-white outline-none text-white placeholder:text-gray-600"
               />
               <button className="bg-white text-black px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                 Subscribe
               </button>
            </div>
          </div>

          {/* Columns */}
          <div className="space-y-4">
             <h4 className="font-bold text-sm uppercase tracking-wider text-gray-500">Product</h4>
             <ul className="space-y-2 text-sm font-light text-gray-400">
               <li><Link href="/product" className="hover:text-white transition-colors">The Pillow</Link></li>
               <li><Link href="/product" className="hover:text-white transition-colors">Accessories</Link></li>
               <li><Link href="/membership" className="hover:text-white transition-colors">Membership</Link></li>
             </ul>
          </div>

          <div className="space-y-4">
             <h4 className="font-bold text-sm uppercase tracking-wider text-gray-500">App</h4>
             <ul className="space-y-2 text-sm font-light text-gray-400">
               <li><Link href="#" className="hover:text-white transition-colors">Download for iOS</Link></li>
               <li><Link href="#" className="hover:text-white transition-colors">Download for Android</Link></li>
               <li><Link href="#" className="hover:text-white transition-colors">Release Notes</Link></li>
             </ul>
          </div>

          <div className="space-y-4">
             <h4 className="font-bold text-sm uppercase tracking-wider text-gray-500">Company</h4>
             <ul className="space-y-2 text-sm font-light text-gray-400">
               <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
               <li><Link href="/technology" className="hover:text-white transition-colors">Science</Link></li>
               <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
               <li><Link href="/contact" className="hover:text-white transition-colors">Help Center</Link></li>
             </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div>
            © {currentYear} Morrow Inc. Designed in California.
          </div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
