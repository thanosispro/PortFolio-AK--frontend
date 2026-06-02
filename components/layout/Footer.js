"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ArrowUp } from "lucide-react";
import { FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
const socialLinks = [
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
  { icon: FaFacebook, href: "https://www.facebook.com/share/r/1GWXzJshtg/", label: "Facebook" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="text-2xl font-black tracking-tighter text-white">ARYAN KHADKA</span>
            </Link>
            <p className="text-neutral-400 max-w-sm mb-8 leading-relaxed">
              Capturing moments, telling stories, and creating cinematic experiences that transcend time. Professional videographer and visual storyteller based in Nepal.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, color: "#fff" }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-neutral-500 hover:border-white/20 transition-colors"
                >
                  <link.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-neutral-400 hover:text-white transition-colors text-sm">Home</Link></li>
              <li><Link href="/photos" className="text-neutral-400 hover:text-white transition-colors text-sm">Photography</Link></li>
              <li><Link href="/videos" className="text-neutral-400 hover:text-white transition-colors text-sm">Cinematography</Link></li>
              <li><Link href="/#about" className="text-neutral-400 hover:text-white transition-colors text-sm">About Me</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Let's Talk</h4>
            <p className="text-neutral-400 text-sm mb-2">Want to collaborate?</p>
            <a href="mailto:contact@aryankhadka.com" className="text-white font-medium hover:underline flex items-center gap-2">
              <Mail size={16} />
              aryan.cinematography@gmail.com
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-500 text-xs tracking-wide">
            © {new Date().getFullYear()} ARYAN KHADKA. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-neutral-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest"
          >
            Back to Top
            <span className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/20 transition-colors">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/2 rounded-full blur-3xl -z-10 translate-x-1/2 translate-y-1/2" />
    </footer>
  );
}
