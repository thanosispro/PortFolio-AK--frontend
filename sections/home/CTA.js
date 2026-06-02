"use client";

import { motion } from "framer-motion";
import { Mail, Instagram, ArrowRight, ExternalLink } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto glass-morphism rounded-[3rem] p-8 md:p-20 text-center relative overflow-hidden border border-white/20">
          {/* Background Highlight */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-linear-to-b from-white/10 to-transparent pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white/60 text-xs md:text-sm font-black uppercase tracking-[0.4em] mb-6 block">
              Ready to tell your story?
            </span>
            <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter mb-10 leading-none">
              LET'S CREATE SOMETHING <br /> <span className="text-neutral-500">CINEMATIC.</span>
            </h2>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a
                href="mailto:aryan.cinematography@gmail.com"
                className="w-full md:w-auto px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-full flex items-center justify-center gap-3 hover:bg-neutral-200 transition-all group"
              >
                Send a Message
                <Mail size={18} />
              </a>
              <a
                href="https://www.facebook.com/share/r/1GWXzJshtg/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto px-10 py-5 border border-white/20 text-white font-black uppercase tracking-widest text-sm rounded-full flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all"
              >
                Follow My Work
                <ExternalLink size={18} />
              </a>
            </div>
            
            <div className="mt-16 flex flex-wrap justify-center gap-6 md:gap-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
               <span className="text-white font-black tracking-widest text-xs uppercase italic underline decoration-2 underline-offset-4">ADOBE</span>
               <span className="text-white font-black tracking-widest text-xs uppercase italic underline decoration-2 underline-offset-4">DAVINCI</span>
               <span className="text-white font-black tracking-widest text-xs uppercase italic underline decoration-2 underline-offset-4">SONY</span>
               <span className="text-white font-black tracking-widest text-xs uppercase italic underline decoration-2 underline-offset-4">RONIN</span>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Blobs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-[120px] -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[100px] translate-x-1/4 translate-y-1/4" />
    </section>
  );
}
