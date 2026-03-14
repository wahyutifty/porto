"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { MagneticButton } from "./magnetic-button";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/lib/lang";
import { WhatsappIcon } from "@/components/whatsapp-icon";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loaded, setLoaded] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    async function fetchProfile() {
      try {
        const { data } = await supabase.from("profile").select("*").limit(1).single();
        if (data) setProfile(data);
      } catch (_) {}
      finally { setLoaded(true); }
    }
    fetchProfile();
  }, []);

  const waLink = profile?.whatsapp_number ? `https://wa.me/${profile.whatsapp_number}` : "#";

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const textBgY = useTransform(scrollYProgress, [0, 1], [0, 350]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const textFgY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const bgWord1 = profile?.profession ? profile.profession.split(" ")[0] : "CREATIVE";
  const bgWord2 = profile?.profession ? profile.profession.split(" ").slice(1).join(" ") || "DIRECTOR" : "DIRECTOR";

  return (
    <section ref={containerRef} className="relative w-full overflow-hidden bg-background noise-overlay">

      {/* ─── DESKTOP LAYOUT (md+) ─────────────────────────────── */}
      <div className="hidden md:block relative min-h-[110vh]">

        {/* Background Big Typography */}
        <motion.div style={{ y: textBgY, opacity, scale: textScale }}
          className="absolute inset-0 z-0 flex flex-col items-center justify-center pointer-events-none select-none overflow-hidden">
          <div className="flex flex-col items-start -ml-40 mt-10">
            <h1 className="text-[16vw] leading-[0.75] font-display font-black text-foreground/5 whitespace-nowrap uppercase tracking-tighter -rotate-1 mix-blend-overlay">
              {bgWord1}
            </h1>
            <div className="relative -ml-10 rotate-[2deg]">
              <h1 className="absolute inset-0 blur-2xl text-[17vw] leading-[0.75] font-display font-black text-foreground/10 whitespace-nowrap uppercase tracking-tighter mix-blend-screen opacity-40">
                {bgWord2}
              </h1>
              <h1 className="relative text-[17vw] leading-[0.75] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-foreground/80 to-foreground/30 whitespace-nowrap uppercase tracking-tighter drop-shadow-lg">
                {bgWord2}
              </h1>
            </div>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div style={{ y: imageY, opacity, scale: imageScale, transformOrigin: "bottom center" } as any}
          className="absolute bottom-0 z-10 w-full max-w-5xl h-[85vh] pointer-events-none flex justify-center items-end left-1/2 -translate-x-1/2">
          <div className="relative w-full h-full flex items-end justify-center">
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/80 to-transparent z-20 pointer-events-none" />
            {profile?.photo_url ? (
              <img src={profile.photo_url} alt={profile.name || "Profile"}
                className="w-auto h-[95%] object-cover object-bottom transition-transform duration-700 hover:scale-[1.02] max-w-[90vw] drop-shadow-[0_0_40px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_0_40px_rgba(255,255,255,0.05)]" />
            ) : (
              <div className="w-[40%] h-[80%] bg-zinc-200 dark:bg-zinc-800 rounded-tl-[8rem] rounded-tr-[3rem] border border-b-0 border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-foreground/30 font-bold uppercase text-center px-4 text-sm">
                  [Awaiting Photo]
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Info Box */}
        <motion.div style={{ y: textFgY, opacity }}
          className="relative z-20 max-w-7xl mx-auto px-8 w-full flex flex-col justify-end items-start h-[80vh] pb-[5%] mt-10 pointer-events-auto">
          <motion.div
            initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[480px] bg-background/40 backdrop-blur-2xl p-8 rounded-[2rem] border border-foreground/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] organic-float">

            {profile?.availability_status && (
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-foreground/10 text-foreground text-xs font-bold uppercase tracking-widest mb-6 border border-foreground/20">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground animate-ping" />
                {profile.availability_status}
              </div>
            )}
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4 text-foreground leading-[1.1]">
              {profile?.tagline || (loaded ? <span className="opacity-20">{t("hero_setup_tagline")}</span> : <span className="opacity-0">.</span>)}
            </h2>
            <p className="text-sm text-foreground/60 mb-8 font-medium leading-relaxed">
              {profile?.bio || (loaded && <span className="italic opacity-30">{t("hero_setup_bio")}</span>)}
            </p>
            <div className="flex flex-col gap-3 w-full">
              <MagneticButton className="group relative inline-flex items-center justify-center gap-3 bg-foreground text-background font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-full transition-transform hover:scale-[1.02] w-full">
                <Link href="#portfolio" className="flex items-center gap-2 relative z-10 w-full justify-center">
                  {t("hero_view_projects")}
                  <ArrowDownRight className="h-4 w-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300" />
                </Link>
              </MagneticButton>
              <a href={waLink} target="_blank" rel="noreferrer"
                className="group inline-flex items-center justify-center gap-3 bg-transparent border border-foreground/30 hover:border-foreground text-foreground font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-full transition-all w-full">
                <WhatsappIcon className="h-4 w-4" />
                {t("nav_lets_talk")}
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ─── MOBILE LAYOUT ─────────────────────────────────────── */}
      <div className="md:hidden flex flex-col min-h-screen pt-20">

        {/* Photo top area */}
        <div className="relative w-full flex-1 flex items-end justify-center overflow-hidden" style={{ minHeight: "55vh" }}>
          {/* Background word */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <span className="text-[28vw] font-display font-black text-foreground/5 uppercase tracking-tighter whitespace-nowrap">
              {bgWord1}
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />

          {profile?.photo_url ? (
            <motion.img
              src={profile.photo_url}
              alt={profile.name || "Profile"}
              className="relative z-0 w-auto max-w-[70vw] object-cover object-bottom drop-shadow-2xl"
              style={{ maxHeight: "50vh" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          ) : (
            <div className="relative z-0 w-[55vw] h-[40vh] bg-zinc-200 dark:bg-zinc-800 rounded-t-[5rem] flex items-center justify-center">
              <span className="text-foreground/30 text-xs font-semibold uppercase text-center px-4">[Upload foto di Admin]</span>
            </div>
          )}
        </div>

        {/* Info section below photo */}
        <div className="relative z-10 px-5 pt-4 pb-10 bg-background">

          {profile?.availability_status && (
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/10 text-foreground text-xs font-bold uppercase tracking-widest mb-4 border border-foreground/15">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground animate-ping" />
              {profile.availability_status}
            </motion.div>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-3xl font-display font-black tracking-tight text-foreground leading-[1.1] mb-3">
            {profile?.tagline || (loaded ? <span className="opacity-20 text-2xl font-medium">{t("hero_setup_tagline_mobile")}</span> : "")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-sm text-foreground/55 mb-6 font-medium leading-relaxed">
            {profile?.bio || (loaded && <span className="italic opacity-30">{t("hero_setup_bio_mobile")}</span>)}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }} className="flex flex-col gap-3 w-full">
            <Link href="#portfolio"
              className="flex items-center justify-center gap-3 w-full bg-foreground text-background font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-full">
              {t("hero_view_projects")}
              <ArrowDownRight className="h-4 w-4" />
            </Link>
            <a href={waLink} target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-transparent border border-foreground/30 text-foreground font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-full">
              <WhatsappIcon className="h-4 w-4" />
              {t("nav_lets_talk")}
            </a>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
