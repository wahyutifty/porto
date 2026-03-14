"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/lib/lang";

export function SoftwareTools() {
  const [tools, setTools] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    async function fetchTools() {
      try {
        const { data } = await supabase
          .from("software_tools")
          .select("*")
          .order("sort_order", { ascending: true });
        if (data) setTools(data);
      } catch (_) {}
      finally { setLoaded(true); }
    }
    fetchTools();
  }, []);

  // Tidak tampilkan apa-apa jika belum ada data
  if (!loaded || tools.length === 0) return null;

  return (
    <section className="py-16 px-4 bg-background border-b border-border/20">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs font-bold tracking-[0.25em] uppercase text-foreground/35 mb-10 text-center"
        >
          {t("software_heading")}
        </motion.p>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="flex flex-col items-center gap-2.5 group cursor-default"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl overflow-hidden bg-foreground/5 border border-foreground/10 group-hover:border-foreground/30 transition-all duration-300 flex items-center justify-center shadow-sm group-hover:shadow-md">
                {tool.logo_url ? (
                  <img
                    src={tool.logo_url}
                    alt={tool.name}
                    className="w-full h-full object-contain p-2"
                  />
                ) : (
                  <span className="text-xl font-black text-foreground/20 font-display">
                    {tool.name?.[0]?.toUpperCase() || "?"}
                  </span>
                )}
              </div>
              <span className="text-xs font-semibold text-foreground/50 group-hover:text-foreground/80 transition-colors text-center max-w-[70px] leading-tight">
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
