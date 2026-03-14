"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";

// Komponen marquee statis (bisa pakai langsung dengan props)
export function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const repeated = [...items, ...items, ...items, ...items, ...items];

  return (
    <div className="flex w-full overflow-hidden py-10 bg-background border-y border-border/30">
      <motion.div
        className="flex whitespace-nowrap gap-12 font-display text-4xl md:text-5xl font-black text-foreground/8 uppercase"
        animate={{ x: reverse ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" }}
      >
        {repeated.map((item, idx) => (
          <span key={idx} className="flex gap-12 items-center">
            {item}
            <span className="text-foreground/20 text-2xl not-italic font-light">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// Komponen marquee dinamis — gabung antara skill dan kategori portfolio dari Supabase
export function DynamicMarquee() {
  const [items, setItems] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function fetchItems() {
      try {
        const { data: skillData } = await supabase
          .from("services")
          .select("name")
          .eq("type", "skill")
          .order("sort_order");

        const { data: projData } = await supabase
          .from("projects")
          .select("category")
          .order("category");

        const skills = (skillData || []).map((d: any) => d.name).filter(Boolean);
        const categories = projData
          ? ([...new Set((projData as any[]).map((d: any) => d.category).filter(Boolean))] as string[])
          : [];

        const allLower = new Set(skills.map((s: string) => s.toLowerCase()));
        const uniqueCategories = categories.filter(
          (c: string) => !allLower.has(c.toLowerCase())
        );
        const combined = [...skills, ...uniqueCategories];
        setItems(combined);
      } catch (_) {}
      finally { setLoaded(true); }
    }
    fetchItems();
  }, []);

  // Jangan tampilkan apapun jika tidak ada data
  if (!loaded || items.length === 0) return null;

  return <Marquee items={items} />;
}
