"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { Quote, Star, HelpCircle, ChevronDown } from "lucide-react";
import { useLang } from "@/lib/lang";

export function TestimonialsSection() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLang();

  useEffect(() => {
    async function fetchTestimonials() {
      const { data: testimonials } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false });
      
      setData(testimonials || []);
      setLoading(false);
    }
    fetchTestimonials();
  }, []);

  if (loading || data.length === 0) return null;

  return (
    <section id="testimonials" className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase mb-4 text-primary">{t("testi_label")}</h2>
          <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase leading-none text-stone-900 dark:text-stone-100 whitespace-pre-line">
            {t("testi_heading")}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-background brutal-border brutal-shadow rounded-2xl flex flex-col justify-between"
            >
              <div className="mb-6">
                <Quote className="h-10 w-10 text-primary/20 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg font-medium leading-relaxed italic text-foreground/80">
                  "{item.text}"
                </p>
              </div>
              <div className="flex items-center gap-4 border-t pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                  {item.name[0]}
                </div>
                <div>
                  <p className="font-bold text-sm uppercase">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
