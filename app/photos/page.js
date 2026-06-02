"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Lightbox from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";
import { Camera, Filter } from "lucide-react";

const photos = [
  { src: "/images/1.jpeg", title: "Cultural Essence", category: "Events" },
  { src: "/images/2.jpeg", title: "Cinematic Portrait", category: "Portraits" },
  { src: "/images/3.jpeg", title: "Production Reality", category: "Production" },
  { src: "/images/4.jpeg", title: "The Gaze", category: "Portraits" },
  { src: "/images/5.jpeg", title: "Street Life", category: "Street" },
  // Duplicate for variety in grid if needed, or just use these
  { src: "/images/1.jpeg", title: "Event Depth", category: "Events" },
  { src: "/images/2.jpeg", title: "Shadow Play", category: "Cinematic" },
  { src: "/images/3.jpeg", title: "Gear & Grit", category: "Production" },
];

const categories = ["All", "Events", "Portraits", "Street", "Cinematic", "Production"];

export default function PhotosPage() {
  const [filter, setFilter] = useState("All");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredPhotos = filter === "All" 
    ? photos 
    : photos.filter(p => p.category === filter);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setIsLightboxOpen(true);
  };

  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="container mx-auto px-6">
        <SectionHeader
          subtitle="Photography Portfolio"
          title="CAPTURED STILLS"
          align="center"
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all border",
                filter === cat 
                  ? "bg-white text-black border-white" 
                  : "bg-transparent text-neutral-500 border-white/10 hover:border-white/30"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, i) => (
              <motion.div
                key={`${photo.src}-${i}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="relative group cursor-pointer break-inside-avoid rounded-2xl overflow-hidden border border-white/5"
                onClick={() => openLightbox(i)}
              >
                <div className="relative aspect-auto">
                   <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                   <span className="text-[10px] text-white/60 font-black uppercase tracking-[0.3em] mb-2">
                      {photo.category}
                   </span>
                   <h3 className="text-xl font-black text-white uppercase tracking-tighter">
                      {photo.title}
                   </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPhotos.length === 0 && (
          <div className="py-32 text-center">
             <Camera size={48} className="mx-auto text-neutral-800 mb-4" />
             <p className="text-neutral-500 font-bold uppercase tracking-widest">No photos found in this category.</p>
          </div>
        )}
      </div>

      <Lightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        images={filteredPhotos}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />
    </div>
  );
}
