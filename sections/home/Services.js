"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import GlassCard from "@/components/ui/GlassCard";
import { 
  Video, 
  Camera, 
  Music, 
  Film, 
  Users, 
  Monitor, 
  Paintbrush, 
  Clapperboard 
} from "lucide-react";

const services = [
  {
    title: "Cinematic Videography",
    description: "High-end cinematic visuals for brands, creators, and personal projects with a focus on storytelling.",
    icon: Film,
  },
  {
    title: "Event Coverage",
    description: "Capturing the energy and key moments of events, workshops, and exhibitions with professional precision.",
    icon: Users,
  },
  {
    title: "Commercial Shoots",
    description: "Creating compelling visual content that elevates your brand and engages your target audience.",
    icon: Monitor,
  },
  {
    title: "Music Videos",
    description: "Dynamic and creative music video production that brings musical visions to life through motion.",
    icon: Music,
  },
  {
    title: "Video Editing",
    description: "Professional post-production using industry-standard tools to craft seamless and engaging narratives.",
    icon: Scissors, // Scissors was imported as Scissors in Skills but let's re-import or use Clapperboard
  },
  {
    title: "Color Grading",
    description: "Expert color correction and grading to give your footage a unique and professional cinematic look.",
    icon: Paintbrush,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeader
          subtitle="What I Offer"
          title="PROFESSIONAL VISUAL SERVICES"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <GlassCard
              key={service.title}
              className="group hover:border-white/30 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-500">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight group-hover:translate-x-1 transition-transform">
                {service.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex items-center gap-2 text-white font-bold text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn More</span>
                <span className="w-4 h-px bg-white" />
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
      
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.01] rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
}

import { Scissors } from "lucide-react"; // Import missing icon
