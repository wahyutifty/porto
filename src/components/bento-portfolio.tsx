"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlayCircle, Instagram, Code, ArrowUpRight } from "lucide-react";
import Image from "next/image";

type Tab = "All" | "Video Editor" | "IG Feed" | "UI Design";

const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "Vlog Edit Recap",
    category: "Video Editor",
    type: "video",
    thumbnail: "bg-blue-600",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    id: 2,
    title: "@CreativeStudio",
    category: "IG Feed",
    type: "ig",
    thumbnail: "bg-pink-500",
    colSpan: "col-span-1",
  },
  {
    id: 3,
    title: "Brutal Web App",
    category: "UI Design",
    type: "ui",
    thumbnail: "bg-black",
    colSpan: "col-span-1",
  },
  {
    id: 4,
    title: "Short Film Reel",
    category: "Video Editor",
    type: "video",
    thumbnail: "bg-orange-600",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    id: 5,
    title: "Podcast Teaser",
    category: "Video Editor",
    type: "video",
    thumbnail: "bg-purple-600",
    colSpan: "col-span-1",
  },
  {
    id: 6,
    title: "Fashion Campaign",
    category: "IG Feed",
    type: "ig",
    thumbnail: "bg-gradient-to-tr from-yellow-400 via-red-500 to-pink-500",
    colSpan: "col-span-1 md:col-span-3",
  },
];

export function BentoPortfolio() {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const tabs: Tab[] = ["All", "Video Editor", "IG Feed", "UI Design"];

  const filteredItems = activeTab === "All"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="portfolio" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-foreground pb-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase">Selected Works</h2>
        </div>
        
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-bold uppercase transition-all brutal-border brutal-shadow-hover text-sm ${
                activeTab === tab
                  ? "bg-accent text-black pointer-events-none brutal-shadow translate-x-[-2px] translate-y-[-2px]"
                  : "bg-background text-foreground hover:bg-muted"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid layout */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
        <AnimatePresence>
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              className={`relative overflow-hidden group brutal-border brutal-shadow-hover min-h-[300px] cursor-pointer ${item.colSpan} ${item.thumbnail}`}
            >
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-black/40 md:bg-black/0 group-hover:bg-black/80 transition-all duration-300 z-10 flex flex-col justify-between p-6">
                 {/* Icon based on type */}
                 <div className="flex justify-end opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.type === "video" && <PlayCircle className="h-10 w-10 text-white" />}
                    {item.type === "ig" && <Instagram className="h-10 w-10 text-white" />}
                    {item.type === "ui" && <Code className="h-10 w-10 text-white" />}
                 </div>
                 
                 <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform md:opacity-0 group-hover:opacity-100 delay-100">
                    <span className="bg-accent text-black font-bold uppercase px-3 py-1 text-xs mb-3 inline-block">
                      {item.category}
                    </span>
                    <h3 className="text-white font-display text-3xl md:text-4xl font-black uppercase mb-2">
                      {item.title}
                    </h3>
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mt-4 group-hover:scale-110 transition-transform">
                      <ArrowUpRight className="h-6 w-6 text-black" />
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
