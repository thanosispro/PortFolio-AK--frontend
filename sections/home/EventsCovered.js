"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { Calendar, MapPin, Star } from "lucide-react";

const events = [
  {
    title: "Aloft Creators Mela",
    location: "Aloft Hotel, Thamel",
    description: "Successfully captured the vibrant energy of Nepal's biggest creators gathering. Delivered high-impact reels and cinematic highlights for various influencers and brands.",
    date: "2024",
    highlight: "Primary Videographer"
  },
  {
    title: "Dahaad Book Release",
    location: "Pragya Pratisthan",
    description: "Provided comprehensive event coverage for the grand release of 'Dahaad'. Focused on capturing the literary essence and the emotional weight of the launch.",
    date: "2024",
    highlight: "Production Lead"
  },
  {
    title: "Prithula Book Release",
    location: "Rastriya Nach Ghar",
    description: "Documented the cultural and creative celebration of the Prithula book launch. Managed multi-angle coverage to ensure every significant moment was preserved.",
    date: "2023",
    highlight: "Cinematographer"
  },
  {
    title: "Production Workshop with KhataCharya",
    location: "PutaliSadak",
    description: "Led the visual documentation of a technical production workshop, showcasing technical workflows and gimbal handling expertise to aspiring creators.",
    date: "2023",
    highlight: "Workshop Trainer & Lead"
  },
];

export default function EventsCovered() {
  return (
    <section id="events" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeader
          subtitle="Milestones"
          title="PROMINENT EVENTS COVERED"
        />

        <div className="relative border-l border-white/10 ml-4 md:ml-8 mt-12 md:mt-20">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="relative pl-12 pb-16 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-black z-20 shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
              
              <div className="flex flex-col md:flex-row md:items-start md:gap-12 group">
                {/* Date/Tag Side */}
                <div className="md:w-32 mb-4 md:mb-0 shrink-0">
                   <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                      <span className="text-white font-black text-xs tracking-widest">{event.date}</span>
                   </div>
                </div>

                {/* Content Side */}
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <Star size={16} className="text-white opacity-40" />
                    <span className="text-white/40 text-[10px] uppercase font-bold tracking-[0.2em]">
                      {event.highlight}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-2 leading-tight group-hover:translate-x-1 transition-transform">
                    {event.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-neutral-500 mb-6 font-medium text-sm">
                    <MapPin size={14} />
                    <span>{event.location}</span>
                  </div>
                  
                  <p className="text-neutral-400 leading-relaxed max-w-xl">
                    {event.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Visual embellishments */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-white/[0.02] to-transparent pointer-events-none" />
    </section>
  );
}
