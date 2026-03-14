"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Twitter, Github, Linkedin, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/lib/lang";
import { WhatsappIcon } from "@/components/whatsapp-icon";

export function Footer() {
  const [profile, setProfile] = useState<any>({
    name: "", whatsapp_number: "", instagram: "", twitter: "", github: "", linkedin: ""
  });
  const { t } = useLang();

  useEffect(() => {
    async function loadProfile() {
      try {
        const { data } = await supabase.from("profile")
          .select("name, whatsapp_number, instagram, twitter, github, linkedin")
          .limit(1).single();
        if (data) setProfile(data);
      } catch (err) {
        console.error(err);
      }
    }
    loadProfile();
  }, []);

  const waLink = profile.whatsapp_number
    ? `https://wa.me/${profile.whatsapp_number}`
    : "#";

  // Buat nama tampilan: misal "Budi Santoso" → "BUDI SANTOSO CREATIVE"
  const displayBrand = profile.name
    ? `${profile.name.toUpperCase()} CREATIVE`
    : "PORTO CREATIVE";

  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [-100, 0]);

  return (
    <footer ref={containerRef} className="bg-stone-900 py-24 text-stone-100 relative overflow-hidden flex flex-col items-center justify-center">
      <motion.div style={{ y }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center z-10 relative w-full">
        
        <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter mb-8 text-center uppercase mix-blend-difference">
          {t("footer_ready")} <span className="text-stone-400 italic font-light">{t("footer_create")}</span>
        </h2>

        <p className="max-w-xl mx-auto mb-16 text-lg md:text-xl font-medium opacity-60 text-center leading-relaxed">
          {t("footer_desc")}
        </p>

        <a href={waLink} target="_blank" rel="noreferrer"
          className="bg-stone-100 text-stone-900 px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest elegant-shadow hover:scale-105 transition-transform flex items-center gap-4 mb-24 cursor-pointer">
          <WhatsappIcon className="w-5 h-5 text-green-600" />
          {t("footer_cta")} <ArrowRight className="h-4 w-4" />
        </a>

        <div className="flex gap-4 md:gap-8 mb-16">
          {profile.twitter && (
            <a href={profile.twitter} target="_blank" rel="noreferrer" className="p-4 rounded-full border border-stone-700 hover:bg-stone-100 hover:text-stone-900 hover:-translate-y-2 transition-all">
              <Twitter className="h-5 w-5" />
            </a>
          )}
          {profile.instagram && (
            <a href={profile.instagram} target="_blank" rel="noreferrer" className="p-4 rounded-full border border-stone-700 hover:bg-stone-100 hover:text-stone-900 hover:-translate-y-2 transition-all flex items-center justify-center font-bold font-mono text-sm">
              IG
            </a>
          )}
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" className="p-4 rounded-full border border-stone-700 hover:bg-stone-100 hover:text-stone-900 hover:-translate-y-2 transition-all">
              <Github className="h-5 w-5" />
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="p-4 rounded-full border border-stone-700 hover:bg-stone-100 hover:text-stone-900 hover:-translate-y-2 transition-all">
              <Linkedin className="h-5 w-5" />
            </a>
          )}
        </div>

        <div className="w-full h-px bg-stone-800 mb-8 max-w-lg" />

        <p className="text-xs font-bold tracking-[0.2em] uppercase opacity-40">
          &copy; {new Date().getFullYear()} {displayBrand}. {t("footer_rights")}
        </p>
      </motion.div>

      {/* Background Graphic Parallax */}
      <motion.div style={{ y, scale: 1.1 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_#ffffff_1px,_transparent_1.5px)] bg-[size:48px_48px] z-0" />
    </footer>
  );
}
