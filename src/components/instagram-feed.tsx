"use client";

import { motion } from "framer-motion";
import { Instagram, Heart, MessageCircle } from "lucide-react";
import Link from "next/link";

const feedData = [
  { id: 1, likes: 214, comments: 12, bg: "bg-red-400" },
  { id: 2, likes: 184, comments: 8, bg: "bg-pink-400" },
  { id: 3, likes: 302, comments: 24, bg: "bg-purple-400" },
  { id: 4, likes: 156, comments: 5, bg: "bg-indigo-400" },
  { id: 5, likes: 420, comments: 33, bg: "bg-blue-400" },
  { id: 6, likes: 110, comments: 2, bg: "bg-cyan-400" },
];

export function InstagramFeed() {
  return (
    <section id="feed" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <Instagram className="h-10 w-10 text-pink-500 mb-4" />
          <h2 className="text-4xl font-bold tracking-tight mb-4">@CreativeAgency</h2>
          <p className="text-muted-foreground text-lg max-w-xl">
            Follow my daily updates, behind-the-scenes processes, and snippet reels on Instagram.
          </p>
          <Link
            href="https://instagram.com"
            target="_blank"
            className="mt-6 px-6 py-2 rounded-full border border-border text-foreground hover:bg-muted font-medium transition-colors"
          >
            Follow on IG
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-4">
          {feedData.map((post, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              key={post.id}
              className={`relative aspect-square ${post.bg} group cursor-pointer overflow-hidden rounded-xl`}
            >
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                <div className="flex items-center text-white font-bold text-lg gap-2 mt-4 opacity-0 group-hover:opacity-100 group-hover:mt-0 transition-all duration-300">
                  <Heart className="h-6 w-6 fill-white" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center text-white font-bold text-lg gap-2 mt-4 opacity-0 group-hover:opacity-100 group-hover:mt-0 transition-all duration-300 delay-75">
                  <MessageCircle className="h-6 w-6 fill-white" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
