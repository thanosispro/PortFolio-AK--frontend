"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import GlassCard from "@/components/ui/GlassCard";

export default function About() {
  return (
    <section id="about" className="py-24 bg-black overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden group">
              <Image
                src="/myphotos/2.jpeg"
                alt="Aryan Khadka"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />
            </div>
            
            {/* Experience Tag */}
            <div className="absolute -bottom-6 -right-6 md:bottom-10 md:-right-10 glass-morphism p-6 rounded-2xl z-20">
              <span className="text-4xl md:text-5xl font-black text-white block">3+</span>
              <span className="text-[10px] md:text-xs text-neutral-400 uppercase tracking-widest font-bold">Years of Storytelling</span>
            </div>
            
            {/* Background Decorative Frame */}
            <div className="absolute -top-10 -left-10 w-full h-full border border-white/5 rounded-2xl -z-10" />
          </motion.div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <SectionHeader
              subtitle="The Artist Behind the Lens"
              title="CRAFTING STORIES THROUGH LIGHT & MOTION"
            />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-neutral-400 leading-relaxed text-lg"
            >
              <p>
                Namaste! I'm <span className="text-white font-bold">Aryan Khadka</span>, a 20-year-old visionary dedicated to the art of cinematography and photography. Based in Nepal, my journey is driven by a deep passion for capturing the raw beauty of life and turning it into timeless stories.
              </p>
              <p>
                For me, every frame is a canvas and every movement is a word. Whether it's the high-energy environment of a creator's mela or the intimate moments of a book release, I strive for a cinematic philosophy that balances technical precision with creative intuition.
              </p>
              <p>
                I thrive in <span className="text-white font-bold">team-oriented environments</span>, believing that the best visual outcomes are born from collaborative visions. My goal is simple: to create visuals that don't just look good, but <span className="text-white italic">feel</span> powerful.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-8">
                <GlassCard className="p-4" hover={false}>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-1">Communication</h4>
                  <p className="text-xs text-neutral-500">Connecting ideas through visuals.</p>
                </GlassCard>
                <GlassCard className="p-4" hover={false}>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-1">Storytelling</h4>
                  <p className="text-xs text-neutral-500">Narratives that resonate.</p>
                </GlassCard>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />
    </section>
  );
}
