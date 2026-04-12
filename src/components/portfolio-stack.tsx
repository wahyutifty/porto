"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { PlayCircle, ArrowUpRight, Loader2, Layers, X, ExternalLink, FileText, Link as LinkIcon, Volume2, VolumeX, Heart, MessageCircle, Send } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/lib/lang";

// Wrapper parallax kustom
function ParallaxCard({ children, offset = 50, className }: { children: React.ReactNode, offset?: number, className?: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>;
}

const CATEGORY_STYLES = [
  { color: "bg-foreground", textCol: "text-background" },
  { color: "bg-primary", textCol: "text-white" },
  { color: "bg-accent", textCol: "text-white" },
  { color: "bg-zinc-800", textCol: "text-white" },
  { color: "bg-rose-600", textCol: "text-white" },
  { color: "bg-amber-500", textCol: "text-white" },
  { color: "bg-emerald-700", textCol: "text-white" },
  { color: "bg-violet-700", textCol: "text-white" },
];

// Konversi berbagai format YouTube URL ke embed URL
function toYoutubeEmbedUrl(url: string): string {
  if (!url) return "";
  // Tangani youtu.be/ID
  const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1&mute=1`;
  // Tangani youtube.com/watch?v=ID
  const longMatch = url.match(/[?&]v=([^&]+)/);
  if (longMatch) return `https://www.youtube.com/embed/${longMatch[1]}?autoplay=1&mute=1`;
  // Jika sudah embed URL, tambahkan autoplay
  if (url.includes("/embed/")) return url.includes("autoplay") ? url : url + "?autoplay=1&mute=1";
  return url;
}

// ── Modal Video Player ──────────────────────────────────────────────
function VideoModal({ project, onClose }: { project: any; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);
  const isYoutube = project.media_type === "youtube_embed";
  const isVideo = project.media_type === "video";

  // Tutup dengan ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock scroll body
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
      >
        {/* Backdrop blur */}
        <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative z-10 w-full max-w-5xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4 px-1">
            <div>
              <p className="text-white/50 text-xs font-semibold uppercase tracking-widest">{project.category}</p>
              <h3 className="text-white font-display text-2xl font-bold">{project.title}</h3>
            </div>
            <div className="flex items-center gap-3">
              {isVideo && (
                <button onClick={() => { if (videoRef.current) videoRef.current.muted = !muted; setMuted(m => !m); }}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors">
                  {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>
              )}
              {project.action_link && (
                <a href={project.action_link} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary/80 transition-colors">
                  <ExternalLink className="h-4 w-4" />
                  {project.action_text || "Buka Link"}
                </a>
              )}
              <button onClick={onClose}
                className="p-2 rounded-full bg-white/10 hover:bg-red-500/80 text-white transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Video Player */}
          <div className="relative w-full bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            style={{ aspectRatio: "16/9" }}>

            {/* Top bar sinematik */}
            <div className="absolute top-0 w-full h-10 bg-black/80 flex items-center px-4 gap-2 z-10 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-500 cursor-pointer" onClick={onClose} />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="flex-1 mx-4 h-6 bg-white/10 rounded-md flex items-center px-3">
                <span className="text-white/30 text-xs font-mono truncate">
                  {isYoutube ? toYoutubeEmbedUrl(project.media_url) : project.media_url || "Video"}
                </span>
              </div>
            </div>

            {/* YouTube Embed */}
            {isYoutube && project.media_url && (
              <iframe
                src={toYoutubeEmbedUrl(project.media_url)}
                className="absolute inset-0 w-full h-full pt-10"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}

            {/* Video file MP4 */}
            {isVideo && project.media_url && (
              <video
                ref={videoRef}
                src={project.media_url}
                controls
                autoPlay
                className="absolute inset-0 w-full h-full pt-10 bg-black"
                style={{ objectFit: "contain" }}
              />
            )}

            {/* Fallback jika media_url kosong */}
            {!project.media_url && (
              <div className="absolute inset-0 flex items-center justify-center text-white/30 flex-col gap-3 pt-10">
                <PlayCircle className="h-16 w-16 opacity-20" />
                <p className="text-sm">Media tidak tersedia</p>
              </div>
            )}
          </div>

          {/* Deskripsi */}
          {project.description && (
            <p className="mt-4 text-white/60 text-sm leading-relaxed px-1">{project.description}</p>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Project Card ──────────────────────────────────────────────
function ProjectCard({ project, idx, onPlay }: { project: any; idx: number; onPlay: (p: any) => void }) {
  const { t } = useLang();
  const isWide = idx === 2;
  const frameType = project.frame_type || "clean_minimal";
  const isVideo = project.media_type === "video" || project.media_type === "youtube_embed";

  const handleClick = () => {
    if (isVideo && project.media_url) {
      onPlay(project);
    } else if (project.action_link) {
      window.open(project.action_link, "_blank");
    }
  };

  // Define top/bottom offsets for each frame to avoid cropping
  let paddingTop = "pt-0";
  let paddingBottom = "pb-0";

  if (frameType === "desktop_browser") paddingTop = "pt-10";
  if (frameType === "square_feed") { paddingTop = "pt-14"; paddingBottom = "pb-12 text-black bg-white"; }
  if (frameType === "video_player" || isVideo) { paddingTop = "pt-10"; paddingBottom = "pb-12"; }
  if (frameType === "document_reader") paddingTop = "pt-12";

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={handleClick}
      className={`relative overflow-hidden group rounded-2xl elegant-border elegant-shadow h-auto ${frameType === "square_feed" ? "bg-white" : "bg-zinc-800"} ${isVideo ? "cursor-pointer" : project.action_link ? "cursor-pointer" : "cursor-default"} ${isWide ? "sm:col-span-2" : ""}`}
    >
      {/* ── Frame Headers ── */}

      {/* Browser frame */}
      {frameType === "desktop_browser" && (
        <div className="absolute top-0 w-full h-10 bg-black/60 backdrop-blur-md flex items-center px-4 gap-2 border-b border-white/10 z-10">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <div className="ml-4 h-3 bg-white/20 w-1/3 rounded-full hidden md:block" />
        </div>
      )}

      {/* Instagram/feed frame */}
      {frameType === "square_feed" && (
        <div className="absolute top-0 w-full h-14 bg-white/95 backdrop-blur-md flex items-center justify-between px-4 border-b border-black/10 z-10 group-hover:opacity-0 transition-opacity duration-300">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 p-[2px]">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                <div className="w-[85%] h-[85%] rounded-full bg-zinc-100" />
              </div>
            </div>
            <span className="text-black font-semibold text-sm">@feed</span>
          </div>
          <div className="flex flex-col gap-1">
            {[0, 1, 2].map(i => <div key={i} className="w-1 h-1 bg-black/40 rounded-full" />)}
          </div>
        </div>
      )}

      {/* Thumbnail / Main Image (DYNAMIC HEIGHT) */}
      <div className={`w-full ${paddingTop} ${paddingBottom} relative`}>
        {project.thumbnail_url ? (
          <img 
            src={project.thumbnail_url} 
            alt={project.title} 
            className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02] block" 
          />
        ) : (
          <div className="w-full aspect-video bg-zinc-800 flex items-center justify-center">
             <Layers className="h-10 w-10 text-white/10" />
          </div>
        )}
      </div>

      {/* ── Frame Footers ── */}

      {/* Instagram/feed footer */}
      {frameType === "square_feed" && (
        <div className="absolute bottom-0 w-full h-12 bg-white/95 backdrop-blur-md flex items-center px-4 gap-4 border-t border-black/10 z-10 group-hover:opacity-0 transition-opacity duration-300">
          <Heart className="h-5 w-5 text-black" />
          <MessageCircle className="h-5 w-5 text-black" />
          <Send className="h-5 w-5 text-black" />
        </div>
      )}

      {/* Document frame header (as footer here for layout) */}
      {frameType === "document_reader" && (
        <div className="absolute top-0 w-full h-12 bg-white/90 backdrop-blur-md flex items-center px-6 border-b border-black/10 z-10 gap-3">
          <FileText className="h-4 w-4 text-black/40" />
          <div className="h-2 bg-black/10 rounded w-1/3" />
          <div className="h-2 bg-black/10 rounded w-1/4 ml-auto" />
        </div>
      )}

      {/* Mobile notch */}
      {frameType === "mobile_mockup" && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-black/50 rounded-full z-10" />
      )}

      {/* Link badge */}
      {project.media_type === "link" && (
        <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md p-2 rounded-lg z-10 border border-white/20">
          <LinkIcon className="h-4 w-4 text-white" />
        </div>
      )}

      {/* ── VIDEO FRAME indicators ── */}
      {(frameType === "video_player" || isVideo) && (
        <>
          <div className="absolute top-0 w-full h-10 bg-black/80 backdrop-blur-md flex items-center px-5 border-b border-white/10 z-10 gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-white/40 text-xs font-mono uppercase tracking-widest">
              {project.media_type === "youtube_embed" ? "YT" : "MP4"}
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 bg-black/70 backdrop-blur-md px-5 py-3 z-10 group-hover:opacity-0 transition-opacity duration-300 border-t border-white/10">
            <div className="flex items-center gap-4">
              <PlayCircle className="text-white h-5 w-5 fill-white shrink-0" />
              <div className="flex-1 h-1.5 bg-white/20 rounded-full relative">
                <div className="absolute left-0 top-0 h-full w-1/3 bg-primary rounded-full" />
                <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg" />
              </div>
              <span className="text-white/60 text-xs font-mono shrink-0">KLIK PLAY</span>
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-300 z-10">
            <div className="w-20 h-20 bg-black/40 backdrop-blur-xl rounded-full flex items-center justify-center border-2 border-white/30 shadow-2xl shadow-black/50">
              <PlayCircle className="text-white h-10 w-10 ml-1 fill-white/20" />
            </div>
          </div>
        </>
      )}

      {/* ── Hover overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex flex-col justify-end p-6">
        <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out flex justify-between items-end">
          <div>
            <span className="text-zinc-500 dark:text-zinc-400 font-semibold text-sm mb-2 block tracking-wider uppercase">{project.category}</span>
            <h4 className="text-white font-display text-2xl font-bold tracking-tight">{project.title}</h4>
            {project.description && <p className="text-white/60 text-sm mt-1 line-clamp-2">{project.description}</p>}
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0 ml-4 border-2 border-white/40 bg-white/10 backdrop-blur-md">
            {isVideo ? <PlayCircle className="text-white h-6 w-6 ml-0.5" /> : <ArrowUpRight className="text-white h-6 w-6" />}
          </div>
        </div>
        {isVideo && (
          <p className="mt-2 text-white/40 text-xs">{t("portfolio_click_play")}</p>
        )}
      </div>
    </motion.div>
  );
}

// ── Main Portfolio Stack ──────────────────────────────────────────────
export function PortfolioStack() {
  const [loading, setLoading] = useState(true);
  const [categorized, setCategorized] = useState<{ name: string; projects: any[] }[]>([]);
  const [activeVideo, setActiveVideo] = useState<any | null>(null);
  const { t } = useLang();

  useEffect(() => {
    async function fetchProjects() {
      try {
        const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
        if (error) throw error;
        const map: Record<string, any[]> = {};
        (data || []).forEach((p) => {
          if (!map[p.category]) map[p.category] = [];
          map[p.category].push(p);
        });
        setCategorized(Object.entries(map).map(([name, projects]) => ({ name, projects })));
      } catch (_) { }
      finally { setLoading(false); }
    }
    fetchProjects();
  }, []);

  if (loading) return (
    <section id="portfolio" className="py-32 flex items-center justify-center bg-background">
      <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
    </section>
  );

  if (categorized.length === 0) return (
    <section id="portfolio" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-5xl font-display font-bold">{t("portfolio_empty_title")}</h2>
        <p className="text-foreground/40 mt-6 text-lg">{t("portfolio_empty_desc")}</p>
      </div>
    </section>
  );

  return (
    <>
      <section id="portfolio" className="py-32 w-full bg-background relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="border-b border-foreground/10 pb-8 mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h2 className="text-sm font-bold tracking-[0.3em] uppercase mb-4 text-zinc-500 dark:text-zinc-400">Selected Archive</h2>
              <h2 className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-[0.8] text-foreground -ml-1">
                Featured<br />Works.
              </h2>
            </div>
            <p className="max-w-xs text-foreground/50 text-base font-medium leading-relaxed mb-1 md:text-right mix-blend-difference">
              Carefully curated projects demonstrating strategy, design, and motion.
            </p>
          </div>

          <div className="flex flex-col gap-40">
            {categorized.map((cat, index) => {
              const style = CATEGORY_STYLES[index % CATEGORY_STYLES.length];
              return (
                <div key={cat.name} className="flex flex-col lg:flex-row gap-8 lg:gap-16 w-full relative">

                  {/* Floating Category Title (Breaking Grid) */}
                  <div className="w-full lg:w-1/4 lg:sticky lg:top-40 h-fit z-20">
                    <motion.div
                      initial={{ opacity: 0, filter: "blur(20px)", y: 100 }}
                      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      viewport={{ once: true, margin: "-100px" }}
                      className="relative"
                    >
                      <span className="text-[12rem] font-black font-display leading-none absolute -top-24 -left-10 text-foreground/5 pointer-events-none select-none z-0">
                        0{index + 1}
                      </span>
                      <div className="relative z-10 pt-10 border-t-2 border-primary w-12 mb-6"></div>
                      <h3 className="text-4xl md:text-5xl font-display font-black mb-4 leading-[0.9] text-foreground z-10 relative break-words">
                        {cat.name}
                      </h3>
                      <p className="text-sm font-bold uppercase tracking-widest text-foreground/40 mt-6">{cat.projects.length} Entries</p>
                    </motion.div>
                  </div>

                  {/* Asymmetrical Masonry-like Grid */}
                  <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 h-fit relative z-10 mt-10 lg:mt-0">
                    {cat.projects.map((project, idx) => {
                      // Bikin grid sedikit berantakan secara sengaja (organic layout)
                      const isEven = idx % 2 === 0;
                      const marginTop = idx > 0 && isEven ? "md:-mt-20" : "md:mt-24";
                      const rotate = isEven ? "hover:-rotate-1" : "hover:rotate-1";
                      const parallaxOffset = isEven ? 60 : 120; // Kolom genap dan ganjil beda kecepatan

                      return (
                        <ParallaxCard key={project.id} offset={parallaxOffset} className={`${marginTop} ${rotate} transition-transform duration-500 perspective-[1000px]`}>
                          <motion.div
                            initial={{ opacity: 0, y: 150, scale: 0.8, rotateX: 15, filter: "blur(10px)" }}
                            whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)" }}
                            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: (idx % 2) * 0.15 }}
                            viewport={{ once: true, margin: "-50px" }}
                            style={{ transformOrigin: "bottom center" }}
                          >
                            <ProjectCard project={project} idx={idx} onPlay={setActiveVideo} />
                          </motion.div>
                        </ParallaxCard>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideo && (
        <VideoModal project={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </>
  );
}
