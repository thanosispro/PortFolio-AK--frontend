"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import GlassCard from "@/components/ui/GlassCard";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sagar Lamichhane",
    role: "Event Organizer",
    content: "Aryan's ability to capture the soul of an event is unmatched. His work for the Creators Mela was beyond our expectations.",
    rating: 5,
  },
  {
    name: "Pooja Sharma",
    role: "Author",
    content: "The cinematic highlights Aryan created for my book launch perfectly captured the emotional depth of the day. Highly professional!",
    rating: 5,
  },
  {
    name: "Rohan Tamang",
    role: "Commercial Director",
    content: "A fast learner with an incredible creative vision. Aryan is my go-to for any technical production and editing needs.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeader
          subtitle="Client Appreciation"
          title="VOICES OF COLLABORATION"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <GlassCard
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col h-full"
            >
              <div className="mb-6">
                <Quote size={32} className="text-white opacity-20" />
              </div>
              <p className="text-neutral-400 italic mb-8 grow">
                "{testimonial.content}"
              </p>
              <div>
                <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                <p className="text-neutral-500 text-xs uppercase tracking-widest font-medium">
                  {testimonial.role}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none">
         <div className="h-full w-full bg-[radial-gradient(circle_at_center,_#fff_1px,_transparent_1px)] bg-[size:40px_40px]" />
      </div>
    </section>
  );
}
