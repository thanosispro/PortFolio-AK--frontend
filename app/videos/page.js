"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import VideoModal from "@/components/ui/VideoModal";
import { cn } from "@/lib/utils";
import { Play, Clapperboard, Tv } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
const videoCategories = [
  { id: "all", name: "All Works" },
  { id: "films", name: "Cinematic Films" },
  { id: "reels", name: "Social Reels" },
  { id: "events", name: "Event Highlights" },
];

const videos = [
  { src: "/videos/1.mp4", title: "Visual Symphony", type: "films", orientation: "landscape" },
  { src: "/videos/5.mp4", title: "Energy Rush", type: "reels", orientation: "portrait" },
  { src: "/videos/2.mp4", title: "The Narrative", type: "films", orientation: "landscape" },
  { src: "/videos/3.mp4", title: "Creators Mela Peak", type: "events", orientation: "landscape" },
  { src: "/videos/4.mp4", title: "Abstract Motion", type: "films", orientation: "landscape" },
  { src: "/videos/5.mp4", title: "Momentum", type: "reels", orientation: "portrait" },
];

export default function VideosPage() {
  const [filter, setFilter] = useState("all");
  const [selectedVideo, setSelectedVideo] = useState(null);

  const filteredVideos = filter === "all"
    ? videos
    : videos.filter(v => v.type === filter);

  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="container mx-auto px-6">
        <SectionHeader
          subtitle="Portfolio Motion"
          title="CINEMATIC HUB"
          align="center"
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {videoCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={cn(
                "px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all border shrink-0",
                filter === cat.id
                  ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                  : "bg-transparent text-neutral-500 border-white/10 hover:border-white/30"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredVideos.map((video, i) => (
              <motion.div
                key={`${video.src}-${i}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={cn(
                  "relative group cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/5",
                  video.orientation === "portrait" ? "aspect-[9/16] md:row-span-2" : "aspect-video"
                )}
                onClick={() => setSelectedVideo(video)}
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                >
                  <source src={video.src} type="video/mp4" />
                </video>

                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-80" />

                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-full glass-morphism flex items-center justify-center">
                      {video.orientation === "portrait" ? <FaInstagram size={18} /> : <Tv size={18} />}
                    </div>
                    <div className="px-3 py-1 glass-morphism rounded-full">
                      <span className="text-[10px] font-black uppercase tracking-widest">{video.type}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter mb-4 translate-y-2 group-hover:translate-y-0 transition-transform">
                      {video.title}
                    </h3>
                    <button className="flex items-center gap-3 text-white font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black">
                        <Play size={14} fill="black" />
                      </div>
                      Play Film
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredVideos.length === 0 && (
          <div className="py-32 text-center">
            <Clapperboard size={48} className="mx-auto text-neutral-800 mb-4" />
            <p className="text-neutral-500 font-bold uppercase tracking-widest">No films found in this category.</p>
          </div>
        )}
      </div>

      <VideoModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        videoSrc={selectedVideo?.src}
        title={selectedVideo?.title}
      />
    </div>
  );
}
