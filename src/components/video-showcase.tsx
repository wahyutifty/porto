"use client";

import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

export function VideoShowcase() {
  const videos = [
    { title: "Commercial Reel 2024", duration: "1:20", bg: "bg-gray-800", height: "h-[400px]" },
    { title: "Music Video Highlights", duration: "3:45", bg: "bg-gray-900", height: "h-[300px]" },
    { title: "Short Film Promo", duration: "2:10", bg: "bg-gray-700", height: "h-[300px]" },
  ];

  return (
    <section id="videos" className="py-24 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold tracking-tight mb-4">Video Editing Showcase</h2>
        <p className="text-muted-foreground text-lg mb-12 max-w-2xl">
          Visual storytelling crafted through meticulous editing, color grading, and dynamic sound design.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`relative rounded-2xl overflow-hidden cursor-pointer group ${videos[0].bg} ${videos[0].height}`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <PlayCircle className="text-white/60 h-20 w-20 group-hover:scale-110 group-hover:text-white transition-all duration-300" />
            </div>
            <div className="absolute bottom-6 left-6 right-6">
               <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-white text-2xl font-bold">{videos[0].title}</h3>
                    <p className="text-white/60 text-sm">{videos[0].duration}</p>
                  </div>
                  <div className="bg-white/20 px-3 py-1 rounded text-white text-xs font-semibold backdrop-blur-md">Hover to Preview</div>
               </div>
            </div>
          </motion.div>

          {/* Sub Showcases */}
          <div className="flex flex-col gap-8">
             {videos.slice(1).map((video, idx) => (
                <motion.div
                  key={video.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative rounded-2xl overflow-hidden cursor-pointer group ${video.bg} ${video.height}`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayCircle className="text-white/60 h-16 w-16 group-hover:scale-110 group-hover:text-white transition-all duration-300" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                     <div className="flex justify-between items-end">
                        <h3 className="text-white text-xl font-bold">{video.title}</h3>
                        <p className="text-white/60 text-sm bg-black/40 px-2 py-1 rounded">{video.duration}</p>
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
