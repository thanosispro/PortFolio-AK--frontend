"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import GlassCard from "@/components/ui/GlassCard";
import { 
  Camera, 
  Video, 
  Layers, 
  Scissors, 
  Palette, 
  Image as ImageIcon,
  Zap,
  Target
} from "lucide-react";

const skills = [
  {
    category: "Software Expertise",
    items: [
      { name: "Adobe Premiere Pro", icon: Scissors, level: 95 },
      { name: "Da Vinci Resolve", icon: Layers, level: 90 },
      { name: "Adobe Lightroom", icon: Palette, level: 85 },
      { name: "Adobe Photoshop", icon: ImageIcon, level: 80 },
      { name: "Adobe Illustrator", icon: Target, level: 75 },
    ]
  },
  {
    category: "Production Expertise",
    items: [
      { name: "DSLR Handling", icon: Camera, level: 100 },
      { name: "Gimbal Handling", icon: Zap, level: 95 },
      { name: "Lighting Setup", icon: Video, level: 90 },
      { name: "Color Grading", icon: Palette, level: 90 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#080808]">
      <div className="container mx-auto px-6">
        <SectionHeader
          subtitle="Toolkit & Expertise"
          title="MASTERING THE CRAFT"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {skills.map((group, groupIdx) => (
            <div key={group.category}>
              <h3 className="text-white font-bold text-xl mb-8 uppercase tracking-widest border-l-4 border-white pl-4">
                {group.category}
              </h3>
              <div className="space-y-6">
                {group.items.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: groupIdx === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                          <skill.icon size={18} className="text-white" />
                        </div>
                        <span className="text-white font-medium">{skill.name}</span>
                      </div>
                      <span className="text-neutral-500 text-sm font-bold">{skill.level}%</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                        className="h-full bg-linear-to-r from-neutral-600 to-white"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Floating Skill Cards */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {["Creative Vision", "Storytelling", "Fast Learner", "Team Oriented"].map((item, i) => (
            <GlassCard key={item} className="flex flex-col items-center text-center py-10">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4"
              >
                 <Zap size={24} className="text-white" />
              </motion.div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs">{item}</h4>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
