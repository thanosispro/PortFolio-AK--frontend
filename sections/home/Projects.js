"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { Play, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const featuredProjects = [
  {
    title: "Cinematic Urban Flow",
    category: "Cinematography",
    video: "/videos/2.mp4",
    grid: "col-span-1 md:col-span-2 row-span-1 md:row-span-2",
  },
  {
    title: "The Pulse of Thamel",
    category: "Event Highlight",
    video: "/videos/3.mp4",
    grid: "col-span-1 row-span-1",
  },
  {
    title: "Abstract Vision",
    category: "Creative Edit",
    video: "/videos/4.mp4",
    grid: "col-span-1 row-span-1",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <SectionHeader
            subtitle="Portfolio Highlights"
            title="FEATURED CREATIONS"
            className="mb-0 md:mb-0"
          />
          <Link 
            href="/videos"
            className="group flex items-center gap-2 text-white font-bold text-xs uppercase tracking-[0.2em] mb-4 md:mb-4 hover:opacity-70 transition-opacity"
          >
            View All Projects
            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[300px] md:auto-rows-[400px] gap-6">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={project.grid}
            >
              <div className="group relative w-full h-full rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                >
                  <source src={project.video} type="video/mp4" />
                </video>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[10px] text-white/60 font-black uppercase tracking-[0.3em] mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black text-white mb-4">
                      {project.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                     <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black shadow-lg">
                        <Play size={20} fill="black" />
                     </button>
                     <span className="text-white text-xs font-bold uppercase tracking-widest">Watch Film</span>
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
