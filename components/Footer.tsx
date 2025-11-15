"use client";

import Link from "next/link";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: "M¹ Pillow", href: "/product" },
      { label: "Technology", href: "/technology" },
      { label: "Specifications", href: "/product" },
    ],
    company: [
      { label: "About", href: "/" },
      { label: "Programs", href: "/programs" },
      { label: "Updates", href: "/updates" },
    ],
    support: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/contact" },
      { label: "Privacy", href: "/" },
    ],
  };

  return (
    <footer className="relative py-20 px-6 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block text-3xl font-bold tracking-tight hover:opacity-80 transition-opacity">
              <span className="gradient-text">MORROW</span>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Pioneering the future of self-discovery through AI-enabled dream recording 
              and psychoanalytic identity mapping.
            </p>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                    aria-label={link.label}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                    aria-label={link.label}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                    aria-label={link.label}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              © {currentYear} Morrow. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-gray-500">
              <button
                className="hover:text-white transition-colors"
                tabIndex={0}
                aria-label="Privacy Policy"
              >
                Privacy Policy
              </button>
              <button
                className="hover:text-white transition-colors"
                tabIndex={0}
                aria-label="Terms of Service"
              >
                Terms of Service
              </button>
              <button
                className="hover:text-white transition-colors"
                tabIndex={0}
                aria-label="Cookie Policy"
              >
                Cookies
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

