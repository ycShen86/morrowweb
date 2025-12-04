"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavigationProps {
  scrolled: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ scrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: "The Pillow", href: "/product" },
    { label: "The Science", href: "/technology" },
    { label: "The App", href: "/the-app" },
    { label: "Membership", href: "/membership" },
  ];

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav
      className={`fixed inset-x-4 md:inset-x-8 mx-auto z-50 transition-all duration-300 ease-out rounded-3xl border border-white/5 ${
        scrolled
          ? "top-4 max-w-6xl py-3 shadow-lg bg-black/80 backdrop-blur-xl"
          : "top-6 max-w-7xl py-4 shadow-sm bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Left: Logo */}
          <Link href="/" className="text-xl font-bold tracking-tight text-white hover:opacity-70 transition-opacity z-50 relative">
             MORROW
          </Link>

          {/* Center: Links */}
          <div className="hidden md:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-light tracking-wide transition-colors duration-300 ${
                  pathname === item.href ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="#" className="text-sm font-light text-gray-400 hover:text-white transition-colors">
              Sign In
            </Link>
            
            {/* Download App Icon */}
            <Link href="/the-app" className="text-gray-400 hover:text-white transition-colors" aria-label="Download App">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
              </svg>
            </Link>

            <Link
              href="/product"
              className="px-5 py-2 bg-white text-black text-sm font-medium rounded-full hover:bg-gray-200 transition-colors duration-300"
            >
              Shop Morrow
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white z-50 relative"
            onClick={handleMenuToggle}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span
                className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${
                  isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div 
          className={`fixed inset-0 bg-black z-40 flex flex-col justify-center items-center transition-all duration-300 ${
            isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
        >
          <div className="flex flex-col items-center space-y-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-light text-white hover:text-gray-400 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="h-px w-12 bg-white/10 my-4" />
            <Link href="#" onClick={() => setIsMenuOpen(false)} className="text-lg text-gray-400">
              Sign In
            </Link>
             <Link
              href="/product"
              onClick={() => setIsMenuOpen(false)}
              className="px-8 py-3 bg-white text-black text-lg font-medium rounded-full hover:bg-gray-200 transition-colors"
            >
              Shop Morrow
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
