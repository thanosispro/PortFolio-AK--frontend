"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function VideoModal({ isOpen, onClose, videoSrc, title }) {
  if (!isOpen || !videoSrc) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]"
        >
          <X size={32} />
        </button>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full h-full max-w-6xl flex flex-col justify-center gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-black">
            <video
              src={videoSrc}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
          </div>
          <div className="px-4">
             <h3 className="text-white font-black text-2xl uppercase tracking-widest">{title || "Cinematic Film"}</h3>
             <p className="text-neutral-500 text-sm mt-1 uppercase tracking-widest font-bold">Aryan Khadka • Director of Photography</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
