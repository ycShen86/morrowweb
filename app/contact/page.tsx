"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function ContactPage() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation scrolled={scrolled} />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="space-y-6">
            <div className="text-sm text-gray-500 uppercase tracking-widest">05 Contact</div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white">
              Get in
              <br />
              <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Questions about our technology? Interested in partnerships? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-12">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold text-white">Reach Out</h2>
                  <p className="text-lg text-gray-400 leading-relaxed">
                    Whether you're interested in our beta program, have questions about the technology, 
                    or want to explore partnership opportunities, we're here to help.
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                {[
                  {
                    icon: "📧",
                    title: "Email",
                    content: "hello@morrow.tech",
                    description: "General inquiries and support",
                  },
                  {
                    icon: "🏢",
                    title: "Office",
                    content: "San Francisco, CA",
                    description: "United States",
                  },
                  {
                    icon: "🤝",
                    title: "Partnerships",
                    content: "partners@morrow.tech",
                    description: "Research and business inquiries",
                  },
                  {
                    icon: "💬",
                    title: "Social",
                    content: "@MorrowTech",
                    description: "Follow us on X and LinkedIn",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl border border-white/10 shadow-sm">
                      {item.icon}
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                      <p className="text-gray-200">{item.content}</p>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Office Hours */}
              <div className="p-8 bg-white/5 rounded-2xl border border-white/10 shadow-lg backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-4 text-white">Response Time</h3>
                <div className="space-y-3 text-gray-400">
                  <p>We typically respond within 24-48 hours during business days.</p>
                  <div className="h-px bg-white/10 my-4" />
                  <div className="flex justify-between">
                    <span>Mon - Fri</span>
                    <span>9:00 AM - 6:00 PM PST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="relative p-10 bg-white/5 rounded-3xl border border-white/10 shadow-lg backdrop-blur-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors text-white placeholder:text-gray-600"
                    placeholder="Your name"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors text-white placeholder:text-gray-600"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-400">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors text-white appearance-none"
                  >
                    <option value="">Select a topic</option>
                    <option value="beta">Beta Program</option>
                    <option value="product">Product Inquiry</option>
                    <option value="partnership">Partnership</option>
                    <option value="research">Research Collaboration</option>
                    <option value="press">Press & Media</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors text-white resize-none placeholder:text-gray-600"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </main>
  );
}
