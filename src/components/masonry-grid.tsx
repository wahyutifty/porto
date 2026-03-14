"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/link";
import { ArrowUpRight } from "lucide-react";

// Placeholder data representing portfolio items
const portfolioItems = [
  { id: 1, title: "Fintech App UI", category: "UI/UX", height: "h-64", color: "bg-blue-300" },
  { id: 2, title: "Brand Identity", category: "Branding", height: "h-96", color: "bg-purple-300" },
  { id: 3, title: "Nike Promo", category: "Video", height: "h-80", color: "bg-orange-300" },
  { id: 4, title: "Web3 Landing Page", category: "UI/UX", height: "h-96", color: "bg-green-300" },
  { id: 5, title: "Modern Logo Set", category: "Branding", height: "h-64", color: "bg-pink-300" },
  { id: 6, title: "Social Media Kits", category: "Graphic Design", height: "h-80", color: "bg-yellow-300" },
];

export function MasonryGrid() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "UI/UX", "Branding", "Video", "Graphic Design"];

  const filteredItems = filter === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold tracking-tight mb-4">Selected Works</h2>
          <p className="text-muted-foreground text-lg max-w-xl">
            A showcase of my recent client projects, concept designs, and experiments across various creative disciplines.
          </p>
        </div>
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? "bg-foreground text-background" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry Layout Simulation using CSS columns (tailwind columns-X) */}
      <motion.div 
        layout 
        className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        {filteredItems.map((item) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            key={item.id}
            className="group relative rounded-2xl overflow-hidden cursor-pointer"
          >
            {/* Visual Placeholder (in a real app, use next/image) */}
            <div className={`w-full ${item.height} ${item.color} flex items-center justify-center`}>
              {/* Optional overlay graphic here */}
              <span className="text-black/50 font-bold text-2xl uppercase opacity-20 rotate-[-15deg]">{item.category}</span>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
               <div className="flex justify-between items-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div>
                    <h3 className="text-white font-semibold text-xl">{item.title}</h3>
                    <p className="text-white/70 text-sm mt-1">{item.category}</p>
                  </div>
                  <div className="bg-white p-2 rounded-full">
                    <ArrowUpRight className="h-5 w-5 text-black" />
                  </div>
               </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
