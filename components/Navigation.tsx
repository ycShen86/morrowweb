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
    { number: "01", label: "Product", href: "/product" },
    { number: "02", label: "Technology", href: "/technology" },
    { number: "03", label: "Programs", href: "/programs" },
    { number: "04", label: "Updates", href: "/updates" },
    { number: "05", label: "Contact", href: "/contact" },
  ];

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleMenuToggle();
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        scrolled 
          ? "bg-black/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity">
            <span className="gradient-text">MORROW</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-all duration-300 cursor-pointer group relative ${
                  pathname === item.href ? "text-white" : "text-gray-400 hover:text-white"
                }`}
                aria-label={`Navigate to ${item.label}`}
              >
                <span className="text-gray-600 group-hover:text-gray-400 mr-1 transition-colors duration-300">
                  {item.number}
                </span>
                {item.label}
                {/* Underline effect */}
                <span className={`absolute -bottom-1 left-0 h-px bg-white transition-all duration-300 ${
                  pathname === item.href ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={handleMenuToggle}
            onKeyDown={handleKeyDown}
            aria-label="Toggle menu"
            tabIndex={0}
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

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 animate-fade-in">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block text-left transition-colors duration-200 ${
                  pathname === item.href ? "text-white" : "text-gray-400 hover:text-white"
                }`}
                aria-label={`Navigate to ${item.label}`}
              >
                <span className="text-gray-600 mr-2">{item.number}</span>
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

