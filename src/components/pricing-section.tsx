"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/lib/lang";
import { WhatsappIcon } from "@/components/whatsapp-icon";

export function PricingSection() {
  const [plans, setPlans] = useState<any[]>([]);
  const [waNumber, setWaNumber] = useState("1234567890");
  const [defaultMsg, setDefaultMsg] = useState("Halo, saya tertarik!");
  const { t } = useLang();

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_DEFAULT_MESSAGE) {
      setDefaultMsg(process.env.NEXT_PUBLIC_DEFAULT_MESSAGE);
    }
    async function fetchData() {
      try {
        const [pricingRes, profileRes] = await Promise.all([
          supabase.from("services").select("*").eq("type", "pricing").order("sort_order"),
          supabase.from("profile").select("whatsapp_number").limit(1).single(),
        ]);
        if (pricingRes.data && pricingRes.data.length > 0) setPlans(pricingRes.data);
        if (profileRes.data?.whatsapp_number) setWaNumber(profileRes.data.whatsapp_number);
      } catch (_) {}
    }
    fetchData();
  }, []);

  // Jika belum ada data dari Supabase, section tidak ditampilkan
  if (plans.length === 0) return null;

  const getWaLink = (planName: string) =>
    `https://wa.me/${waNumber}?text=${encodeURIComponent(`${defaultMsg} (Service Plan: ${planName})`)}`;


  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-50, 150]);

  // ── Hard-coded B&W card styles — tidak pakai CSS vars ─────────────────
  // Kartu 0: abu muda/putih (light/dark)
  // Kartu 1 (popular / tengah): hitam pekat
  // Kartu 2: putih/cream (light), stone-800 (dark)
  const getCardStyle = (idx: number, isPopular: boolean) => {
    if (isPopular) {
      // Kartu tengah: selalu hitam dengan teks putih
      return {
        card: "bg-zinc-900 text-zinc-50",
        button: "bg-zinc-50 text-zinc-900 hover:bg-white",
        feature: "opacity-80",
        label: "text-zinc-400",
      };
    }
    if (idx === 0) {
      // Kartu kiri: light di light mode, dark di dark mode
      return {
        card: "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100",
        button: "bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90",
        feature: "opacity-70",
        label: "text-zinc-500 dark:text-zinc-400",
      };
    }
    // Kartu kanan: abu gelap
    return {
      card: "bg-zinc-200 text-zinc-900 dark:bg-zinc-700 dark:text-zinc-100",
      button: "bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:opacity-90",
      feature: "opacity-70",
      label: "text-zinc-500 dark:text-zinc-400",
    };
  };

  return (
    <section ref={containerRef} id="services" className="py-24 md:py-32 w-full bg-background relative z-10 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-20 border-b border-foreground/10 pb-8 gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4 text-foreground/40">{t("pricing_label")}</p>
            <h3 className="text-5xl md:text-7xl font-display font-black tracking-tighter leading-[0.9] text-foreground">
              {t("pricing_heading").split("\n").map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}
            </h3>
          </div>
          <p className="max-w-sm text-foreground/55 font-medium text-base md:text-lg md:text-right">
            {t("pricing_desc")}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="flex flex-col lg:flex-row gap-5 items-stretch max-w-6xl mx-auto">
          {plans.map((plan: any, idx: number) => {
            const isPopular = plan.is_popular;
            const style = getCardStyle(idx, isPopular);
            const heightClass = isPopular
              ? "lg:-mt-8 lg:mb-8"
              : idx === 0 ? "lg:mt-12" : "lg:mt-4 lg:mb-4";

            return (
              <motion.div
                key={plan.id || plan.name}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className={`p-8 md:p-10 rounded-[2rem] flex flex-col justify-between flex-1 relative transition-all duration-500 hover:-translate-y-2 shadow-xl ${style.card} ${heightClass}`}
              >
                {/* Popular badge */}
                {isPopular && (
                  <div className="absolute -top-3 -right-3 bg-zinc-900 text-zinc-50 text-[10px] font-black uppercase tracking-widest py-2 px-5 rounded-full rotate-[12deg] shadow-xl border-2 border-zinc-50">
                    {t("pricing_favored")}
                  </div>
                )}

                <div className="mb-10">
                  <h4 className={`text-xs font-bold tracking-[0.2em] mb-5 uppercase ${style.label}`}>
                    {plan.name}
                  </h4>
                  <div className="text-5xl md:text-6xl font-black font-display tracking-tighter">
                    {plan.price}
                  </div>
                </div>

                <ul className="space-y-3 mb-12 flex-1">
                  {(plan.features || []).map((feature: string, i: number) => (
                    <li key={i} className={`flex items-start gap-3 text-sm font-medium ${style.feature}`}>
                      <Check className="h-4 w-4 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={getWaLink(plan.name)}
                  target="_blank" rel="noopener noreferrer"
                  className={`w-full flex justify-center items-center gap-2 py-4 rounded-xl font-bold uppercase tracking-wider text-sm transition-all hover:scale-[1.02] ${style.button}`}
                >
                  <WhatsappIcon className="w-4 h-4" />
                  {plan.button_text || t("pricing_inquire")}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
