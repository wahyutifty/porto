"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/lib/lang";

const COLORS = [
  "bg-zinc-900 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-900",
  "bg-white text-zinc-900 border border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-700",
  "bg-zinc-800 text-zinc-100",
  "bg-zinc-200 text-zinc-900 dark:bg-zinc-700 dark:text-zinc-100",
  "bg-zinc-950 text-zinc-50",
  "bg-zinc-100 text-zinc-800 border border-zinc-300 dark:bg-zinc-800 dark:text-zinc-200",
  "bg-zinc-700 text-zinc-100",
  "bg-zinc-300 text-zinc-900 dark:bg-zinc-600 dark:text-zinc-100",
  "bg-neutral-900 text-neutral-100",
];
const ROTATES = ["-rotate-3", "rotate-2", "-rotate-[4deg]", "rotate-3", "rotate-[1deg]", "-rotate-2", "rotate-[4deg]", "-rotate-[1deg]", "rotate-1"];

export function ServicePills() {
  const [skills, setSkills] = useState<any[]>([]);
  const { t } = useLang();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function fetchSkills() {
      try {
        // Ambil dari tabel services type='skill' — dikelola di Admin > Resume > tab Keahlian
        const { data } = await supabase
          .from("services")
          .select("name")
          .eq("type", "skill")
          .order("sort_order");
        if (data && data.length > 0) {
          setSkills(data.map((d: any) => d.name));
        }
      } catch (_) {}
      finally { setLoaded(true); }
    }
    fetchSkills();
  }, []);

  const defaultSkills = [
    "Videography", "UI/UX Design", "Content Creator", 
    "Motion Graphics", "Branding Strategy", "Copywriting",
    "Creative Direction", "Web Development", "Cinematography"
  ];
  const skillsToDisplay = skills.length > 0 ? skills : (loaded ? ["Tambahkan Keahlian di Admin"] : defaultSkills);

  const displaySkills = skillsToDisplay.map((name, i) => ({
    title: name,
    rotate: ROTATES[i % ROTATES.length],
    color: COLORS[i % COLORS.length],
  }));

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none opacity-50 noise-overlay" />
      
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-sm font-bold tracking-[0.2em] uppercase mb-12 text-zinc-500 dark:text-zinc-400">{t("skills_heading")}</h2>
      </div>
      <div className="max-w-[1400px] mx-auto px-4 relative z-10 flex flex-wrap justify-center items-center gap-x-4 gap-y-6 md:gap-x-8 md:gap-y-10 pb-20 mt-8">
        {displaySkills.map((skill, index) => {
          // Bikin animasi parallax pergerakan float yang unik per pill
          const yFloat = index % 2 === 0 ? [0, -15, 0] : [0, 15, 0];
          const duration = 6 + (index % 4);

          return (
            <motion.div key={index}
              className={`px-8 md:px-10 py-4 md:py-5 text-lg md:text-2xl font-bold tracking-tight ${skill.rotate} ${skill.color} rounded-full cursor-grab active:cursor-grabbing shadow-lg hover:shadow-xl transition-shadow backdrop-blur-md`}
              drag dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }} dragElastic={0.2}
              whileHover={{ scale: 1.05, rotate: 0 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              animate={{ y: yFloat }}
              transition={{ delay: index * 0.05, y: { duration, repeat: Infinity, ease: "easeInOut" } }}>
              {skill.title}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
