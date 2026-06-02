import Hero from "@/sections/home/Hero";
import About from "@/sections/home/About";
import Skills from "@/sections/home/Skills";
import Services from "@/sections/home/Services";
import EventsCovered from "@/sections/home/EventsCovered";
import Projects from "@/sections/home/Projects";
import PhotoPreview from "@/sections/home/PhotoPreview";
import VideoPreview from "@/sections/home/VideoPreview";
import Testimonials from "@/sections/home/Testimonials";
import CTA from "@/sections/home/CTA";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <Skills />
      <Services />
      <EventsCovered />
      <Projects />
      <PhotoPreview />
      <VideoPreview />
      <Testimonials />
      <CTA />
    </div>
  );
}
