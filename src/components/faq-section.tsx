"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { useLang } from "@/lib/lang";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLang();

  useEffect(() => {
    async function fetchFaqs() {
      const { data: faqs } = await supabase
        .from("faqs")
        .select("*")
        .order("sort_order", { ascending: true });
      
      setData(faqs || []);
      setLoading(false);
    }
    fetchFaqs();
  }, []);

  if (loading || data.length === 0) return null;

  return (
    <section id="faq" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
             <HelpCircle className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase mb-4 text-stone-900 dark:text-stone-100 whitespace-pre-line">
            {t("faq_heading")}
          </h2>
          <p className="text-muted-foreground max-w-md">
            {t("faq_desc")}
          </p>
        </div>

        <div className="space-y-4">
          {data.map((faq, i) => (
            <div
              key={i}
              className="brutal-border rounded-2xl overflow-hidden bg-background"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                aria-expanded={openIndex === i}
              >
                <span className="text-lg font-bold pr-8">{faq.question}</span>
                <span className="shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                   {openIndex === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-muted-foreground leading-relaxed border-t pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
