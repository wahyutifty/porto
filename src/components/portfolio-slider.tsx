"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, PlayCircle, Instagram, Code, ArrowUpRight } from "lucide-react";

const CATEGORIES = [
  {
    id: "video",
    name: "Video Editing",
    description: "Loud, dynamic, and retention-optimized visual storytelling.",
    icon: <PlayCircle className="h-12 w-12" />,
    color: "bg-primary",
    projects: [
      { id: 1, title: "Cinematic Reel", thumb: "bg-zinc-800" },
      { id: 2, title: "Vlog Highlight", thumb: "bg-zinc-700" },
      { id: 3, title: "Music Video", thumb: "bg-zinc-900" },
    ],
  },
  {
    id: "ig",
    name: "Instagram Feeds",
    description: "Curated aesthetic grids that dominate the algorithm.",
    icon: <Instagram className="h-12 w-12" />,
    color: "bg-accent text-black",
    projects: [
      { id: 4, title: "Fashion Brand", thumb: "bg-pink-500" },
      { id: 5, title: "Tech Startup", thumb: "bg-blue-400" },
      { id: 6, title: "Personal Brand", thumb: "bg-yellow-400" },
    ],
  },
  {
    id: "ui",
    name: "UI/UX Design",
    description: "Brutal, high-converting web experiences that stand out.",
    icon: <Code className="h-12 w-12" />,
    color: "bg-foreground text-background",
    projects: [
      { id: 7, title: "Web3 Platform", thumb: "bg-purple-600" },
      { id: 8, title: "E-Commerce", thumb: "bg-green-500" },
      { id: 9, title: "Agency Site", thumb: "bg-orange-500" },
    ],
  },
];

export function PortfolioSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % CATEGORIES.length);
  };

  const slidePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + CATEGORIES.length) % CATEGORIES.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
      position: "absolute" as const,
    }),
  };

  const currentCategory = CATEGORIES[currentIndex];

  return (
    <section id="portfolio" className="py-24 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-foreground pb-6 mb-12">
          <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase">Masterpieces</h2>
          
          <div className="flex gap-4">
          <button 
            onClick={slidePrev}
            className="p-4 brutal-border brutal-shadow-hover bg-white text-black hover:-translate-y-1 transition-transform"
          >
            <ArrowLeft className="h-8 w-8" />
          </button>
          <button 
            onClick={slideNext}
            className="p-4 brutal-border brutal-shadow-hover bg-primary text-white hover:-translate-y-1 transition-transform"
          >
            <ArrowRight className="h-8 w-8" />
          </button>
        </div>
        </div>

        <div className="relative min-h-[700px] md:min-h-[500px] w-full mt-10">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full h-full flex flex-col md:flex-row gap-8 absolute top-0 left-0"
            >
              <div className={`w-full md:w-1/3 p-10 brutal-border brutal-shadow flex flex-col justify-between ${currentCategory.color}`}>
                <div>
                  <div className="mb-8 p-4 bg-white/20 inline-block rounded-none brutal-border">
                    {currentCategory.icon}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-display font-black uppercase mb-4 leading-none">
                    {currentCategory.name}
                  </h3>
                  <p className="text-xl font-bold opacity-80 mt-6 md:mt-10">
                    {currentCategory.description}
                  </p>
                </div>
                
                <div className="mt-12">
                  <span className="font-display font-black text-6xl opacity-20">
                    0{currentIndex + 1} / 0{CATEGORIES.length}
                  </span>
                </div>
              </div>

              <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                {currentCategory.projects.map((project, idx) => (
                  <div 
                    key={project.id} 
                    className={`relative overflow-hidden group brutal-border min-h-[250px] cursor-pointer ${project.thumb} ${idx === 2 ? 'sm:col-span-2 min-h-[200px]' : ''}`}
                  >
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-6">
                       <div className="translate-y-4 group-hover:translate-y-0 transition-transform">
                          <h4 className="text-white font-display text-2xl font-black uppercase mb-2">
                            {project.title}
                          </h4>
                          <div className="w-12 h-12 brutal-border bg-accent text-black flex items-center justify-center mt-4">
                            <ArrowUpRight className="h-6 w-6" />
                          </div>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
