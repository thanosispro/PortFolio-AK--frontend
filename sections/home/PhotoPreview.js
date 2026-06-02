"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowRight, Camera } from "lucide-react";

const previewPhotos = [
  { src: "/images/1.jpeg", alt: "Cinematic Photography 1", size: "col-span-1 row-span-1" },
  { src: "/images/2.jpeg", alt: "Cinematic Photography 2", size: "col-span-1 row-span-2" },
  { src: "/images/3.jpeg", alt: "Cinematic Photography 3", size: "col-span-1 row-span-1" },
  { src: "/images/4.jpeg", alt: "Cinematic Photography 4", size: "col-span-1 row-span-1" },
  { src: "/images/5.jpeg", alt: "Cinematic Photography 5", size: "col-span-2 row-span-1" },
];

export default function PhotoPreview() {
  return (
    <section id="photography" className="py-24 bg-[#080808]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <SectionHeader
            subtitle="Through My Lens"
            title="STILL MOMENTS"
            className="mb-0 md:mb-0"
          />
          <Link
            href="/photos"
            className="group flex items-center gap-2 px-6 py-3 border border-white/10 rounded-full text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
          >
            Gallery
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          {previewPhotos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={photo.size}
            >
              <div className="group relative w-full h-full rounded-2xl overflow-hidden cursor-pointer">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                   <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex flex-col items-center">
                      <Camera size={32} className="text-white mb-2" />
                      <span className="text-white text-[10px] font-black uppercase tracking-[0.3em]">View Full</span>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
