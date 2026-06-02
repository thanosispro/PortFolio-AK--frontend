"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { Play, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FaInstagram } from "react-icons/fa";
const previewVideos = [
  { src: "/videos/5.mp4", title: "Cinematic Reel", type: "portrait" },
  { src: "/videos/1.mp4", title: "Production Highlight", type: "landscape" },
  { src: "/videos/2.mp4", title: "Visual Story", type: "landscape" },
];

export default function VideoPreview() {
  return (
    <section id="cinematography" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <SectionHeader
            subtitle="Motion Art"
            title="CINEMATIC JOURNEY"
            className="mb-0 md:mb-0"
          />
          <Link
            href="/videos"
            className="group flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-neutral-200 transition-all"
          >
            All Videos
            <Play size={14} fill="black" className="group-hover:scale-110 transition-transform" />
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Portrait Reel Section */}
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-full aspect-[9/16] rounded-3xl overflow-hidden group border border-white/10"
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/videos/5.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-2 mb-2">
                  <FaInstagram size={20} className="text-white" />
                  <span className="text-[10px] text-white/60 font-black uppercase tracking-widest">Reels Content</span>
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Vertical Storytelling</h3>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Play size={24} fill="white" className="text-white" />
              </div>
            </motion.div>
          </div>

          {/* Landscape Widescreen Section */}
          <div className="lg:w-2/3 flex flex-col gap-8">
            {previewVideos.filter(v => v.type === "landscape").map((video, i) => (
              <motion.div
                key={video.src}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="relative aspect-video rounded-3xl overflow-hidden group border border-white/10"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                >
                  <source src={video.src} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <span className="text-xs text-white/60 font-black uppercase tracking-[0.4em] mb-2">{video.title}</span>
                  <div className="flex justify-between items-end">
                    <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase whitespace-pre-line">
                      {i === 0 ? "Widescreen\nCinematics" : "Production\nExcellence"}
                    </h3>
                    <button className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                      <ArrowRight size={24} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
