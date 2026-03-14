"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/lib/lang";

export function ResumeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [profile, setProfile] = useState<any>(null);
  const [experiences, setExperiences] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    async function fetchData() {
      try {
        const [profileRes, expRes] = await Promise.all([
          supabase.from("profile").select("name, bio, cv_url").limit(1).single(),
          supabase.from("experiences").select("*").order("type").order("sort_order"),
        ]);
        if (profileRes.data) setProfile(profileRes.data);
        if (expRes.data) setExperiences(expRes.data);
      } catch (_) {}
      finally { setLoaded(true); }
    }
    fetchData();
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const workItems = experiences.filter(e => e.type === "work");
  const eduItems = experiences.filter(e => e.type === "education");

  return (
    <section
      ref={containerRef}
      id="about"
      className="py-24 md:py-32 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 relative overflow-hidden"
    >
      {/* Subtle vertical line decoration — no huge watermark */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-zinc-200 dark:via-zinc-800 to-transparent pointer-events-none hidden md:block ml-8" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* ── Left Column: Name + Bio ── */}
          <motion.div style={{ y: y1 }} className="lg:col-span-5 flex flex-col justify-start">
            {/* Section label */}
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-400 dark:text-zinc-500 mb-6">
              {t("resume_label")}
            </p>

            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 text-zinc-900 dark:text-zinc-100 leading-[0.95]">
              {profile?.name
                ? profile.name.split(" ").map((w: string, i: number) => (
                    <span key={i} className="block">{w}</span>
                  ))
                : loaded
                  ? <span className="text-3xl font-medium text-zinc-400">{t("resume_setup_name")}</span>
                  : <span className="opacity-20">...</span>
              }
            </h2>

            {/* Divider */}
            <div className="h-[2px] w-16 bg-zinc-900 dark:bg-zinc-100 mb-8 rounded-full" />

            <p className="text-base md:text-lg font-medium text-zinc-600 dark:text-zinc-400 max-w-md mb-10 leading-relaxed">
              {profile?.bio || (loaded
                ? <span className="opacity-50 italic text-sm">{t("resume_setup_bio")}</span>
                : ""
              )}
            </p>

            {profile?.cv_url ? (
              <a
                href={profile.cv_url}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center bg-zinc-900 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 tracking-widest text-sm font-bold uppercase px-8 py-4 rounded-full hover:scale-105 transition-transform w-max shadow-md"
              >
                {t("resume_download")}
              </a>
            ) : loaded ? (
              <span className="inline-flex items-center px-8 py-4 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-600 font-semibold w-max text-sm cursor-not-allowed">
                {t("resume_no_cv")}
              </span>
            ) : null}
          </motion.div>

          {/* ── Right Column: Experience + Education ── */}
          <div className="lg:col-span-7 flex flex-col gap-14 pt-4 lg:pt-12">

            {/* Work Experience */}
            <div>
              <h3 className="text-[10px] font-black tracking-[0.35em] uppercase text-zinc-400 dark:text-zinc-500 flex items-center gap-4 mb-8">
                <span className="w-8 h-[1.5px] bg-zinc-400 dark:bg-zinc-600 rounded-full" />
                {t("resume_work")}
              </h3>
              <div className="flex flex-col gap-6">
                {workItems.length === 0 && loaded && (
                  <p className="text-zinc-400 dark:text-zinc-600 italic text-sm">
                    {t("resume_no_work")}
                  </p>
                )}
                {workItems.map((exp, i) => (
                  <motion.div
                    key={exp.id || i}
                    initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true, margin: "-40px" }}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between group border-b border-zinc-200 dark:border-zinc-800 pb-5"
                  >
                    <div className="flex flex-col gap-1.5">
                      <span className="font-mono text-xs tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                        {exp.year_range}
                      </span>
                      <span className="text-xl md:text-2xl font-display font-black text-zinc-900 dark:text-zinc-100">
                        {exp.role_or_degree}
                      </span>
                    </div>
                    <span className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 font-medium sm:text-right mt-2 sm:mt-0">
                      {exp.company_or_school}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-[10px] font-black tracking-[0.35em] uppercase text-zinc-400 dark:text-zinc-500 flex items-center gap-4 mb-8">
                <span className="w-8 h-[1.5px] bg-zinc-400 dark:bg-zinc-600 rounded-full" />
                {t("resume_education")}
              </h3>
              <div className="flex flex-col gap-6">
                {eduItems.length === 0 && loaded && (
                  <p className="text-zinc-400 dark:text-zinc-600 italic text-sm">
                    {t("resume_no_edu")}
                  </p>
                )}
                {eduItems.map((edu, i) => (
                  <motion.div
                    key={edu.id || i}
                    initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true, margin: "-40px" }}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between group border-b border-zinc-200 dark:border-zinc-800 pb-5"
                  >
                    <div className="flex flex-col gap-1.5">
                      <span className="font-mono text-xs tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                        {edu.year_range}
                      </span>
                      <span className="text-xl md:text-2xl font-display font-black text-zinc-900 dark:text-zinc-100">
                        {edu.role_or_degree}
                      </span>
                    </div>
                    <span className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 font-medium sm:text-right mt-2 sm:mt-0">
                      {edu.company_or_school}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
